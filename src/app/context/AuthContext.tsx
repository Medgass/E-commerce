import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export type UserRole = 'admin' | 'manager' | 'support' | 'client';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  active: boolean;
  phone?: string;
  address?: string;
  createdAt: string;
}

interface StoredUser extends User {
  password: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
  isAdmin: () => boolean;
  getAllUsers: () => User[];
  updateUserRole: (userId: string, role: UserRole) => void;
  toggleUserStatus: (userId: string, active: boolean) => void;
  deleteUser: (userId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ADMIN_EMAIL = 'admin@test.com';
const LEGACY_ADMIN_EMAIL = 'admin@entahi.com';
const PRIMARY_ADMIN_ID = '1';
const USERS_STORAGE_KEY = 'users';

const defaultUsers: StoredUser[] = [
  {
    id: PRIMARY_ADMIN_ID,
    email: ADMIN_EMAIL,
    password: 'admin123',
    name: 'Admin Principal',
    role: 'admin',
    active: true,
    phone: '+216 00 000 000',
    address: 'Tunis, Tunisie',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    email: 'client@test.com',
    password: 'client123',
    name: 'Client Test',
    role: 'client',
    active: true,
    phone: '+216 33 333 333',
    address: 'Nabeul, Tunisie',
    createdAt: new Date().toISOString(),
  },
];

const readUsers = (): StoredUser[] => {
  const savedUsers = localStorage.getItem(USERS_STORAGE_KEY);
  if (!savedUsers) {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(defaultUsers));
    return defaultUsers;
  }

  const parsedUsers = JSON.parse(savedUsers) as StoredUser[];

  // Migrate legacy admin email if needed.
  const migratedUsers = parsedUsers.map((storedUser) => {
    const migratedEmail =
      storedUser.email === LEGACY_ADMIN_EMAIL ? ADMIN_EMAIL : storedUser.email;

    // Enforce a single admin account: only admin@test.com can keep admin role.
    const migratedRole =
      migratedEmail === ADMIN_EMAIL ? 'admin' : storedUser.role === 'admin' ? 'client' : storedUser.role;

    return {
      ...storedUser,
      email: migratedEmail,
      role: migratedRole,
    };
  });

  if (JSON.stringify(migratedUsers) !== JSON.stringify(parsedUsers)) {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(migratedUsers));
  }

  return migratedUsers;
};

const toPublicUser = (storedUser: StoredUser): User => {
  const { password: _password, ...publicUser } = storedUser;
  return publicUser;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<StoredUser[]>(() => readUsers());

  useEffect(() => {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser) as User;
      const normalizedEmail =
        parsedUser.email === LEGACY_ADMIN_EMAIL
          ? ADMIN_EMAIL
          : parsedUser.email;
      const matchedStoredUser = users.find((storedUser) => storedUser.email === normalizedEmail);

      if (matchedStoredUser && matchedStoredUser.active) {
        const hydratedUser = toPublicUser(matchedStoredUser);
        setUser(hydratedUser);
        localStorage.setItem('currentUser', JSON.stringify(hydratedUser));
      } else {
        localStorage.removeItem('currentUser');
      }
    }
  }, [users]);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const normalizedEmail =
      email === LEGACY_ADMIN_EMAIL ? ADMIN_EMAIL : email;

    const foundUser = users.find(u => u.email === normalizedEmail && u.password === password);
    
    if (foundUser && foundUser.active) {
      const userWithoutPassword = toPublicUser(foundUser);
      setUser(userWithoutPassword);
      localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
      return true;
    }
    
    return false;
  };

  const signup = async (email: string, password: string, name: string): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Check if email already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return false;
    }

    // Create new user
    const newUser: StoredUser = {
      id: String(users.length + 1),
      email,
      password,
      name,
      role: 'client',
      active: true,
      phone: '',
      address: '',
      createdAt: new Date().toISOString(),
    };

    setUsers((prev) => [...prev, newUser]);
    
    const userWithoutPassword = toPublicUser(newUser);
    setUser(userWithoutPassword);
    localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
    
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  const isAdmin = () => {
    return user?.role === 'admin';
  };

  const getAllUsers = () => {
    return users.map(toPublicUser);
  };

  const updateUserRole = (userId: string, role: UserRole) => {
    if (role === 'admin' && userId !== PRIMARY_ADMIN_ID) {
      return;
    }

    setUsers((prev) =>
      prev.map((storedUser) =>
        storedUser.id === userId ? { ...storedUser, role } : storedUser
      )
    );

    if (user?.id === userId) {
      const updatedCurrentUser = { ...user, role };
      setUser(updatedCurrentUser);
      localStorage.setItem('currentUser', JSON.stringify(updatedCurrentUser));
    }
  };

  const toggleUserStatus = (userId: string, active: boolean) => {
    setUsers((prev) =>
      prev.map((storedUser) =>
        storedUser.id === userId ? { ...storedUser, active } : storedUser
      )
    );

    if (user?.id === userId && !active) {
      logout();
    }
  };

  const deleteUser = (userId: string) => {
    const targetUser = users.find((storedUser) => storedUser.id === userId);
    if (!targetUser || targetUser.id === PRIMARY_ADMIN_ID || targetUser.role === 'admin') {
      return;
    }

    setUsers((prev) => prev.filter((storedUser) => storedUser.id !== userId));

    if (user?.id === userId) {
      logout();
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        isAdmin,
        getAllUsers,
        updateUserRole,
        toggleUserStatus,
        deleteUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
