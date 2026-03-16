import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import { useNavigate, Link } from 'react-router';
import { ArrowLeft, CreditCard } from 'lucide-react';

interface PaymentMethod {
  id: string;
  name: string;
  enabled: boolean;
}

const METHODS_KEY = 'paymentMethods';
const REFUNDS_KEY = 'refundedOrders';

const defaultMethods: PaymentMethod[] = [
  { id: 'pm-1', name: 'Carte bancaire', enabled: true },
  { id: 'pm-2', name: 'Paiement a la livraison', enabled: true },
  { id: 'pm-3', name: 'Virement bancaire', enabled: false },
];

export function AdminPayments() {
  const { isAdmin } = useAuth();
  const { getAllOrders } = useOrders();
  const navigate = useNavigate();
  const [methods, setMethods] = useState<PaymentMethod[]>(() => {
    const saved = localStorage.getItem(METHODS_KEY);
    return saved ? JSON.parse(saved) : defaultMethods;
  });
  const [refundedOrderIds, setRefundedOrderIds] = useState<string[]>(() => {
    const saved = localStorage.getItem(REFUNDS_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (!isAdmin()) navigate('/');
  }, [isAdmin, navigate]);

  useEffect(() => {
    localStorage.setItem(METHODS_KEY, JSON.stringify(methods));
  }, [methods]);

  useEffect(() => {
    localStorage.setItem(REFUNDS_KEY, JSON.stringify(refundedOrderIds));
  }, [refundedOrderIds]);

  if (!isAdmin()) return null;

  const orders = getAllOrders();

  const summary = useMemo(() => {
    const total = orders.reduce((sum, order) => sum + order.total, 0);
    const refunded = orders
      .filter((order) => refundedOrderIds.includes(order.id))
      .reduce((sum, order) => sum + order.total, 0);
    return { total, refunded, net: total - refunded };
  }, [orders, refundedOrderIds]);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/admin" className="inline-flex items-center gap-2 mb-8 hover:text-gray-600 transition-colors">
          <ArrowLeft className="w-5 h-5" /> Retour au Dashboard
        </Link>

        <h1 className="text-4xl mb-2">Gestion des paiements</h1>
        <p className="text-gray-600 mb-8">Activez les moyens de paiement, suivez les transactions et les remboursements.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 shadow-lg"><p className="text-sm text-gray-500">Total transactions</p><p className="text-2xl">{summary.total.toFixed(2)} DT</p></div>
          <div className="bg-white p-4 shadow-lg"><p className="text-sm text-gray-500">Remboursé</p><p className="text-2xl text-red-600">{summary.refunded.toFixed(2)} DT</p></div>
          <div className="bg-white p-4 shadow-lg"><p className="text-sm text-gray-500">Net</p><p className="text-2xl text-green-600">{summary.net.toFixed(2)} DT</p></div>
        </div>

        <div className="bg-white p-6 shadow-lg mb-8">
          <h2 className="text-2xl mb-4 flex items-center gap-2"><CreditCard className="w-6 h-6" /> Méthodes de paiement</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {methods.map((method) => (
              <div key={method.id} className="border p-3 flex justify-between items-center">
                <span>{method.name}</span>
                <button
                  onClick={() => setMethods((prev) => prev.map((item) => item.id === method.id ? { ...item, enabled: !item.enabled } : item))}
                  className={`px-3 py-1 text-xs ${method.enabled ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700'}`}
                >
                  {method.enabled ? 'Activé' : 'Désactivé'}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white shadow-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left px-4 py-3">Commande</th>
                <th className="text-left px-4 py-3">Client</th>
                <th className="text-left px-4 py-3">Montant</th>
                <th className="text-left px-4 py-3">Statut paiement</th>
                <th className="text-left px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                const isRefunded = refundedOrderIds.includes(order.id);
                const paymentStatus = isRefunded ? 'Remboursé' : order.status === 'completed' ? 'Payé' : 'En attente';
                return (
                  <tr key={order.id} className="border-b">
                    <td className="px-4 py-3">{order.id}</td>
                    <td className="px-4 py-3">{order.userEmail}</td>
                    <td className="px-4 py-3">{order.total} DT</td>
                    <td className="px-4 py-3">{paymentStatus}</td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => {
                          if (isRefunded) {
                            setRefundedOrderIds((prev) => prev.filter((id) => id !== order.id));
                          } else {
                            setRefundedOrderIds((prev) => [...prev, order.id]);
                          }
                        }}
                        className={`px-3 py-1 text-xs ${isRefunded ? 'bg-gray-200 text-gray-800' : 'bg-red-100 text-red-800'}`}
                      >
                        {isRefunded ? 'Annuler remboursement' : 'Rembourser'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
