import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import { useNavigate, Link } from 'react-router';
import { ArrowLeft, Package } from 'lucide-react';
import { toast } from 'sonner';

export function AdminOrders() {
  const { isAdmin } = useAuth();
  const { getAllOrders, updateOrderStatus } = useOrders();
  const navigate = useNavigate();

  if (!isAdmin()) {
    navigate('/');
    return null;
  }

  const orders = getAllOrders();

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

  const handleStatusChange = (orderId: string, newStatus: any) => {
    updateOrderStatus(orderId, newStatus);
    toast.success('Statut de la commande mis à jour');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/admin"
          className="inline-flex items-center gap-2 mb-8 hover:text-gray-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Retour au Dashboard
        </Link>

        <div className="mb-8">
          <h1 className="text-4xl mb-2">Gestion des Commandes</h1>
          <p className="text-gray-600">{orders.length} commandes au total</p>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white shadow-lg p-12 text-center">
            <Package className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-500">Aucune commande pour le moment</p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white shadow-lg p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-xl mb-2">Commande #{order.id}</h3>
                    <p className="text-sm text-gray-600 mb-1">
                      Client: {order.userEmail}
                    </p>
                    <p className="text-sm text-gray-600">
                      Date:{' '}
                      {new Date(order.createdAt).toLocaleDateString('fr-FR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        handleStatusChange(order.id, e.target.value)
                      }
                      className={`px-4 py-2 border-2 focus:outline-none focus:ring-2 focus:ring-black ${getStatusBadge(
                        order.status
                      )}`}
                    >
                      <option value="pending">En attente</option>
                      <option value="processing">En cours</option>
                      <option value="completed">Terminée</option>
                      <option value="cancelled">Annulée</option>
                    </select>
                  </div>
                </div>

                <div className="border-t pt-4 mb-4">
                  <h4 className="font-semibold mb-3">Produits commandés:</h4>
                  <div className="space-y-3">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex gap-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover"
                        />
                        <div className="flex-1">
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-gray-600">
                            {item.category}
                          </p>
                          <p className="text-sm text-gray-600">
                            Quantité: {item.quantity} × {item.price} DT
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">
                            {item.price * item.quantity} DT
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-4 flex justify-between items-center">
                  <span className={`px-4 py-2 ${getStatusBadge(order.status)}`}>
                    {getStatusText(order.status)}
                  </span>
                  <p className="text-2xl font-semibold">
                    Total: {order.total} DT
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
