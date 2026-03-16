import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router';
import { ArrowLeft, TicketPercent, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

interface Coupon {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  validUntil: string;
  usageLimit: number;
  active: boolean;
}

const STORAGE_KEY = 'coupons';

export function AdminCoupons() {
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  const [formData, setFormData] = useState({
    code: '',
    type: 'percentage',
    value: '10',
    validUntil: '',
    usageLimit: '100',
  });

  useEffect(() => {
    if (!isAdmin()) {
      navigate('/');
    }
  }, [isAdmin, navigate]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(coupons));
  }, [coupons]);

  if (!isAdmin()) {
    return null;
  }

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const newCoupon: Coupon = {
      id: `CPN-${Date.now()}`,
      code: formData.code.trim().toUpperCase(),
      type: formData.type as 'percentage' | 'fixed',
      value: Number(formData.value),
      validUntil: formData.validUntil,
      usageLimit: Number(formData.usageLimit),
      active: true,
    };
    setCoupons((prev) => [newCoupon, ...prev]);
    toast.success('Coupon créé');
    setFormData({ code: '', type: 'percentage', value: '10', validUntil: '', usageLimit: '100' });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/admin" className="inline-flex items-center gap-2 mb-8 hover:text-gray-600 transition-colors">
          <ArrowLeft className="w-5 h-5" />
          Retour au Dashboard
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-white shadow-lg p-6 h-fit">
            <h1 className="text-2xl mb-4 flex items-center gap-2">
              <TicketPercent className="w-6 h-6" />
              Promotions et coupons
            </h1>
            <form onSubmit={handleCreate} className="space-y-4">
              <input
                type="text"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                className="w-full border border-gray-300 px-3 py-2"
                placeholder="Code promo"
                required
              />
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full border border-gray-300 px-3 py-2"
              >
                <option value="percentage">Pourcentage (%)</option>
                <option value="fixed">Montant fixe (DT)</option>
              </select>
              <input
                type="number"
                value={formData.value}
                onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                className="w-full border border-gray-300 px-3 py-2"
                min="1"
                required
              />
              <input
                type="date"
                value={formData.validUntil}
                onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
                className="w-full border border-gray-300 px-3 py-2"
                required
              />
              <input
                type="number"
                value={formData.usageLimit}
                onChange={(e) => setFormData({ ...formData, usageLimit: e.target.value })}
                className="w-full border border-gray-300 px-3 py-2"
                min="1"
                required
              />
              <button type="submit" className="w-full bg-black text-white py-2">Créer coupon</button>
            </form>
          </div>

          <div className="lg:col-span-2 bg-white shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left px-4 py-3">Code</th>
                  <th className="text-left px-4 py-3">Remise</th>
                  <th className="text-left px-4 py-3">Validité</th>
                  <th className="text-left px-4 py-3">Limite</th>
                  <th className="text-left px-4 py-3">État</th>
                  <th className="text-left px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {coupons.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-gray-500">Aucun coupon.</td>
                  </tr>
                ) : (
                  coupons.map((coupon) => (
                    <tr key={coupon.id} className="border-b">
                      <td className="px-4 py-3 font-semibold">{coupon.code}</td>
                      <td className="px-4 py-3">{coupon.type === 'percentage' ? `${coupon.value}%` : `${coupon.value} DT`}</td>
                      <td className="px-4 py-3">{coupon.validUntil}</td>
                      <td className="px-4 py-3">{coupon.usageLimit}</td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => setCoupons((prev) => prev.map((item) => item.id === coupon.id ? { ...item, active: !item.active } : item))}
                          className={`px-3 py-1 text-xs ${coupon.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}
                        >
                          {coupon.active ? 'Actif' : 'Inactif'}
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => {
                            setCoupons((prev) => prev.filter((item) => item.id !== coupon.id));
                            toast.success('Coupon supprimé');
                          }}
                          className="p-2 hover:bg-red-50 text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
