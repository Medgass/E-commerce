import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { useNavigate } from 'react-router';
import { User, Package, LogOut, Shield } from 'lucide-react';
import { toast } from 'sonner';

export function Account() {
  const { user, logout, isAdmin } = useAuth();
  const { getUserOrders, getAllOrders } = useOrders();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const displayedOrders = isAdmin() ? getAllOrders() : getUserOrders(user.id);

  const handleLogout = () => {
    logout();
    toast.success('Déconnexion réussie');
    navigate('/');
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      completed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
    };
    return badges[status as keyof typeof badges] || badges.pending;
  };

  const getStatusText = (status: string) => {
    const texts = {
      pending: 'En attente',
      processing: 'En cours',
      completed: 'Terminée',
      cancelled: 'Annulée',
    };
    return texts[status as keyof typeof texts] || status;
  };

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow-lg">
          {/* Header */}
          <div className="p-8 border-b">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center text-2xl">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h1 className="text-3xl mb-1">{user.name}</h1>
                  <p className="text-gray-600">{user.email}</p>
                  {isAdmin() && (
                    <span className="inline-flex items-center gap-1 mt-2 bg-purple-100 text-purple-800 text-xs px-3 py-1">
                      <Shield className="w-3 h-3" />
                      Administrateur
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 hover:bg-gray-50 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Déconnexion
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            {isAdmin() && (
              <div className="mb-8 p-6 bg-purple-50 border border-purple-200">
                <h2 className="text-xl mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Panneau d'administration
                </h2>
                <p className="text-gray-600 mb-4">
                  Accédez au tableau de bord administrateur pour gérer les produits, commandes et plus encore.
                </p>
                <button
                  onClick={() => navigate('/admin')}
                  className="bg-black text-white px-6 py-3 hover:bg-gray-800 transition-colors"
                >
                  Accéder au Dashboard Admin
                </button>
              </div>
            )}

            <h2 className="text-2xl mb-6 flex items-center gap-2">
              <Package className="w-6 h-6" />
              {isAdmin() ? 'Toutes les Commandes Reçues' : 'Mes Commandes'}
            </h2>

            {displayedOrders.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <Package className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <p className="mb-4">
                  {isAdmin()
                    ? "Aucune commande client reçue pour le moment"
                    : "Vous n'avez pas encore passé de commande"}
                </p>
                <button
                  onClick={() => navigate('/shop')}
                  className="bg-black text-white px-6 py-3 hover:bg-gray-800 transition-colors"
                >
                  Découvrir la boutique
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {displayedOrders.map((order) => (
                  <div key={order.id} className="border p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">
                          Commande #{order.id}
                        </p>
                        <p className="text-sm text-gray-600">
                          {new Date(order.createdAt).toLocaleDateString('fr-FR', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </p>
                      </div>
                      <span className={`px-4 py-1 text-sm ${getStatusBadge(order.status)}`}>
                        {getStatusText(order.status)}
                      </span>
                    </div>

                    <div className="space-y-3 mb-4">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex gap-4">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 object-cover"
                          />
                          <div className="flex-1">
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-gray-600">
                              Quantité: {item.quantity} × {item.price} DT
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t pt-4">
                      <p className="text-xl font-semibold text-right">
                        Total: {order.total} DT
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
