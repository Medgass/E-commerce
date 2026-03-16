import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router';
import { ArrowLeft, Truck, MapPin } from 'lucide-react';
import { toast } from 'sonner';

interface ShippingZone {
  id: string;
  name: string;
  fee: number;
  estimatedDays: string;
}

interface Carrier {
  id: string;
  name: string;
  active: boolean;
}

const ZONES_KEY = 'shippingZones';
const CARRIERS_KEY = 'shippingCarriers';

export function AdminShipping() {
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const [zones, setZones] = useState<ShippingZone[]>(() => {
    const saved = localStorage.getItem(ZONES_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  const [carriers, setCarriers] = useState<Carrier[]>(() => {
    const saved = localStorage.getItem(CARRIERS_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  const [zoneForm, setZoneForm] = useState({ name: '', fee: '0', estimatedDays: '2-4 jours' });
  const [carrierName, setCarrierName] = useState('');

  useEffect(() => {
    if (!isAdmin()) navigate('/');
  }, [isAdmin, navigate]);

  useEffect(() => {
    localStorage.setItem(ZONES_KEY, JSON.stringify(zones));
  }, [zones]);

  useEffect(() => {
    localStorage.setItem(CARRIERS_KEY, JSON.stringify(carriers));
  }, [carriers]);

  if (!isAdmin()) return null;

  const addZone = (e: React.FormEvent) => {
    e.preventDefault();
    setZones((prev) => [
      ...prev,
      {
        id: `ZONE-${Date.now()}`,
        name: zoneForm.name,
        fee: Number(zoneForm.fee),
        estimatedDays: zoneForm.estimatedDays,
      },
    ]);
    setZoneForm({ name: '', fee: '0', estimatedDays: '2-4 jours' });
    toast.success('Zone de livraison ajoutée');
  };

  const addCarrier = (e: React.FormEvent) => {
    e.preventDefault();
    setCarriers((prev) => [...prev, { id: `CAR-${Date.now()}`, name: carrierName, active: true }]);
    setCarrierName('');
    toast.success('Transporteur ajouté');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/admin" className="inline-flex items-center gap-2 mb-8 hover:text-gray-600 transition-colors">
          <ArrowLeft className="w-5 h-5" /> Retour au Dashboard
        </Link>

        <h1 className="text-4xl mb-2">Gestion de la livraison</h1>
        <p className="text-gray-600 mb-8">Configurez zones, frais de livraison et transporteurs.</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white shadow-lg p-6">
            <h2 className="text-2xl mb-4 flex items-center gap-2"><MapPin className="w-6 h-6" /> Zones de livraison</h2>
            <form onSubmit={addZone} className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
              <input value={zoneForm.name} onChange={(e) => setZoneForm({ ...zoneForm, name: e.target.value })} className="border px-3 py-2" placeholder="Zone" required />
              <input type="number" value={zoneForm.fee} onChange={(e) => setZoneForm({ ...zoneForm, fee: e.target.value })} className="border px-3 py-2" placeholder="Frais" min="0" required />
              <input value={zoneForm.estimatedDays} onChange={(e) => setZoneForm({ ...zoneForm, estimatedDays: e.target.value })} className="border px-3 py-2" placeholder="Delai" required />
              <button className="md:col-span-3 bg-black text-white py-2">Ajouter la zone</button>
            </form>
            <div className="space-y-2">
              {zones.map((zone) => (
                <div key={zone.id} className="flex justify-between items-center border p-3">
                  <div>
                    <p className="font-medium">{zone.name}</p>
                    <p className="text-sm text-gray-600">{zone.fee} DT - {zone.estimatedDays}</p>
                  </div>
                  <button onClick={() => setZones((prev) => prev.filter((item) => item.id !== zone.id))} className="text-red-600 text-sm">Supprimer</button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white shadow-lg p-6">
            <h2 className="text-2xl mb-4 flex items-center gap-2"><Truck className="w-6 h-6" /> Transporteurs</h2>
            <form onSubmit={addCarrier} className="flex gap-3 mb-4">
              <input value={carrierName} onChange={(e) => setCarrierName(e.target.value)} className="flex-1 border px-3 py-2" placeholder="Nom transporteur" required />
              <button className="bg-black text-white px-4">Ajouter</button>
            </form>
            <div className="space-y-2">
              {carriers.map((carrier) => (
                <div key={carrier.id} className="flex justify-between items-center border p-3">
                  <p className="font-medium">{carrier.name}</p>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setCarriers((prev) => prev.map((item) => item.id === carrier.id ? { ...item, active: !item.active } : item))} className={`px-3 py-1 text-xs ${carrier.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700'}`}>
                      {carrier.active ? 'Actif' : 'Inactif'}
                    </button>
                    <button onClick={() => setCarriers((prev) => prev.filter((item) => item.id !== carrier.id))} className="text-red-600 text-sm">Supprimer</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
