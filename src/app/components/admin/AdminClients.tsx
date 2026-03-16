import { useEffect } from 'react';
import { useAuth, UserRole } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import { useNavigate, Link } from 'react-router';
import { ArrowLeft, UserX } from 'lucide-react';
import { toast } from 'sonner';

const roleOptions: UserRole[] = ['manager', 'support', 'client'];

export function AdminClients() {
  const { isAdmin, user, getAllUsers, updateUserRole, toggleUserStatus, deleteUser } = useAuth();
  const { getAllOrders } = useOrders();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAdmin()) {
      navigate('/');
    }
  }, [isAdmin, navigate]);

  if (!isAdmin()) {
    return null;
  }

  const users = getAllUsers();
  const orders = getAllOrders();

  const getOrderCount = (userId: string) => orders.filter((order) => order.userId === userId).length;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/admin" className="inline-flex items-center gap-2 mb-8 hover:text-gray-600 transition-colors">
          <ArrowLeft className="w-5 h-5" />
          Retour au Dashboard
        </Link>

        <div className="mb-8">
          <h1 className="text-4xl mb-2">Gestion des clients et rôles</h1>
          <p className="text-gray-600">Gérez les comptes utilisateurs, leurs statuts et leurs permissions.</p>
        </div>

        <div className="bg-white shadow-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left px-4 py-3">Client</th>
                <th className="text-left px-4 py-3">Contact</th>
                <th className="text-left px-4 py-3">Commandes</th>
                <th className="text-left px-4 py-3">Rôle</th>
                <th className="text-left px-4 py-3">Statut</th>
                <th className="text-left px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((listedUser) => (
                <tr key={listedUser.id} className="border-b">
                  <td className="px-4 py-3">
                    <p className="font-medium">{listedUser.name}</p>
                    <p className="text-xs text-gray-500">Inscrit le {new Date(listedUser.createdAt).toLocaleDateString('fr-FR')}</p>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    <p>{listedUser.email}</p>
                    <p>{listedUser.phone || '-'}</p>
                  </td>
                  <td className="px-4 py-3">{getOrderCount(listedUser.id)}</td>
                  <td className="px-4 py-3">
                    <select
                      value={listedUser.role}
                      onChange={(e) => {
                        updateUserRole(listedUser.id, e.target.value as UserRole);
                        toast.success('Rôle utilisateur mis à jour');
                      }}
                      className="border border-gray-300 px-2 py-1"
                      disabled={listedUser.id === user?.id}
                    >
                      {roleOptions.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => {
                        toggleUserStatus(listedUser.id, !listedUser.active);
                        toast.success('Statut du compte mis à jour');
                      }}
                      className={`px-3 py-1 text-xs ${
                        listedUser.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}
                      disabled={listedUser.id === user?.id}
                    >
                      {listedUser.active ? 'Actif' : 'Désactivé'}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => {
                        if (confirm('Supprimer ce compte ?')) {
                          deleteUser(listedUser.id);
                          toast.success('Compte supprimé');
                        }
                      }}
                      className="p-2 hover:bg-red-50 text-red-600"
                      disabled={listedUser.role === 'admin' || listedUser.id === user?.id}
                    >
                      <UserX className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
