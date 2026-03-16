import { useEffect } from 'react';
import { useAuth, UserRole } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router';
import { ArrowLeft, Shield } from 'lucide-react';
import { toast } from 'sonner';

const roleOptions: UserRole[] = ['manager', 'support', 'client'];

export function AdminSecurity() {
  const { isAdmin, user, getAllUsers, updateUserRole, toggleUserStatus } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAdmin()) navigate('/');
  }, [isAdmin, navigate]);

  if (!isAdmin()) return null;

  const users = getAllUsers();

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/admin" className="inline-flex items-center gap-2 mb-8 hover:text-gray-600 transition-colors">
          <ArrowLeft className="w-5 h-5" /> Retour au Dashboard
        </Link>

        <h1 className="text-4xl mb-2">Sécurité et accès</h1>
        <p className="text-gray-600 mb-8">Gestion des rôles, accès administrateur et protection contre les comptes non autorisés.</p>

        <div className="bg-white p-6 shadow-lg mb-8">
          <h2 className="text-2xl mb-4 flex items-center gap-2"><Shield className="w-6 h-6" /> Gestion des rôles</h2>
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left px-4 py-3">Utilisateur</th>
                <th className="text-left px-4 py-3">Rôle</th>
                <th className="text-left px-4 py-3">Statut</th>
              </tr>
            </thead>
            <tbody>
              {users.map((listedUser) => (
                <tr key={listedUser.id} className="border-b">
                  <td className="px-4 py-3">{listedUser.name} ({listedUser.email})</td>
                  <td className="px-4 py-3">
                    <select
                      value={listedUser.role}
                      onChange={(e) => {
                        updateUserRole(listedUser.id, e.target.value as UserRole);
                        toast.success('Rôle mis à jour');
                      }}
                      className="border px-2 py-1"
                      disabled={listedUser.id === user?.id}
                    >
                      {roleOptions.map((role) => (
                        <option key={role} value={role}>{role}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => {
                        toggleUserStatus(listedUser.id, !listedUser.active);
                        toast.success('Statut mis à jour');
                      }}
                      className={`px-3 py-1 text-xs ${listedUser.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                      disabled={listedUser.id === user?.id}
                    >
                      {listedUser.active ? 'Autorisé' : 'Bloqué'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white p-6 shadow-lg">
          <h2 className="text-2xl mb-4">Protection contre accès non autorisé</h2>
          <ul className="space-y-2 text-gray-700 text-sm">
            <li>Seuls les comptes avec role admin peuvent accéder au panneau d’administration.</li>
            <li>Les comptes désactivés ne peuvent plus se connecter.</li>
            <li>Le rôle et le statut des utilisateurs sont appliqués immédiatement après sauvegarde.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
