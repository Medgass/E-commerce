import { useEffect, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import { useProducts } from '../../context/ProductContext';
import { useNavigate, Link } from 'react-router';
import { ArrowLeft, TrendingUp } from 'lucide-react';

export function AdminReports() {
  const { isAdmin, getAllUsers } = useAuth();
  const { getAllOrders } = useOrders();
  const { products } = useProducts();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAdmin()) navigate('/');
  }, [isAdmin, navigate]);

  if (!isAdmin()) return null;

  const users = getAllUsers();
  const orders = getAllOrders();

  const metrics = useMemo(() => {
    const today = new Date().toDateString();
    const todayOrders = orders.filter((order) => new Date(order.createdAt).toDateString() === today);
    const salesToday = todayOrders.reduce((sum, order) => sum + order.total, 0);
    const newClients = users.filter((listedUser) => new Date(listedUser.createdAt).toDateString() === today).length;

    const soldMap = new Map<number, { name: string; quantity: number }>();
    orders.forEach((order) => {
      order.items.forEach((item) => {
        const current = soldMap.get(item.id) || { name: item.name, quantity: 0 };
        soldMap.set(item.id, { name: item.name, quantity: current.quantity + item.quantity });
      });
    });

    const topProducts = Array.from(soldMap.values()).sort((a, b) => b.quantity - a.quantity).slice(0, 5);

    return {
      salesToday,
      orderCount: orders.length,
      newClients,
      productCount: products.length,
      topProducts,
      revenue: orders.reduce((sum, order) => sum + order.total, 0),
    };
  }, [orders, products.length, users]);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/admin" className="inline-flex items-center gap-2 mb-8 hover:text-gray-600 transition-colors">
          <ArrowLeft className="w-5 h-5" /> Retour au Dashboard
        </Link>

        <h1 className="text-4xl mb-2">Statistiques et rapports</h1>
        <p className="text-gray-600 mb-8">Analyse des ventes, commandes, clients et performance globale du site.</p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 shadow-lg"><p className="text-sm text-gray-500">Ventes du jour</p><p className="text-2xl">{metrics.salesToday.toFixed(2)} DT</p></div>
          <div className="bg-white p-4 shadow-lg"><p className="text-sm text-gray-500">Commandes totales</p><p className="text-2xl">{metrics.orderCount}</p></div>
          <div className="bg-white p-4 shadow-lg"><p className="text-sm text-gray-500">Nouveaux clients</p><p className="text-2xl">{metrics.newClients}</p></div>
          <div className="bg-white p-4 shadow-lg"><p className="text-sm text-gray-500">Revenu global</p><p className="text-2xl">{metrics.revenue.toFixed(2)} DT</p></div>
        </div>

        <div className="bg-white p-6 shadow-lg">
          <h2 className="text-2xl mb-4 flex items-center gap-2"><TrendingUp className="w-6 h-6" /> Produits les plus vendus</h2>
          {metrics.topProducts.length === 0 ? (
            <p className="text-gray-500">Aucune vente pour le moment.</p>
          ) : (
            <div className="space-y-3">
              {metrics.topProducts.map((product, index) => (
                <div key={product.name} className="flex justify-between border p-3">
                  <span>{index + 1}. {product.name}</span>
                  <span className="font-semibold">{product.quantity} ventes</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
