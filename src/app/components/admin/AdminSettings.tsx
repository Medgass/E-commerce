import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useSiteSettings, SiteSettings } from '../../context/SiteSettingsContext';
import { useNavigate, Link } from 'react-router';
import { ArrowLeft, Save, RotateCcw } from 'lucide-react';
import { toast } from 'sonner';

export function AdminSettings() {
  const { isAdmin } = useAuth();
  const { settings, saveSettings, resetSettings } = useSiteSettings();
  const navigate = useNavigate();
  const [draft, setDraft] = useState<SiteSettings>(settings);

  useEffect(() => {
    if (!isAdmin()) navigate('/');
  }, [isAdmin, navigate]);

  useEffect(() => {
    setDraft(settings);
  }, [settings]);

  if (!isAdmin()) return null;

  const handleSave = () => {
    saveSettings(draft);
    toast.success('Paramètres du site enregistrés');
  };

  const handleReset = () => {
    if (confirm('Réinitialiser tous les paramètres du site ?')) {
      resetSettings();
      toast.success('Paramètres réinitialisés');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/admin" className="inline-flex items-center gap-2 mb-8 hover:text-gray-600 transition-colors">
          <ArrowLeft className="w-5 h-5" /> Retour au Dashboard
        </Link>

        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl mb-2">Paramètres du site</h1>
            <p className="text-gray-600">Nom, logo, contact, langue, devise et SEO.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={handleReset} className="inline-flex items-center gap-2 border px-4 py-2">
              <RotateCcw className="w-4 h-4" /> Réinitialiser
            </button>
            <button onClick={handleSave} className="inline-flex items-center gap-2 bg-black text-white px-4 py-2">
              <Save className="w-4 h-4" /> Sauvegarder
            </button>
          </div>
        </div>

        <div className="bg-white shadow-lg p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 text-sm">Nom du site</label>
            <input value={draft.siteName} onChange={(e) => setDraft({ ...draft, siteName: e.target.value })} className="w-full border px-3 py-2" />
          </div>
          <div>
            <label className="block mb-1 text-sm">Logo (chemin)</label>
            <input value={draft.logoPath} onChange={(e) => setDraft({ ...draft, logoPath: e.target.value })} className="w-full border px-3 py-2" />
          </div>
          <div>
            <label className="block mb-1 text-sm">Email contact</label>
            <input type="email" value={draft.contactEmail} onChange={(e) => setDraft({ ...draft, contactEmail: e.target.value })} className="w-full border px-3 py-2" />
          </div>
          <div>
            <label className="block mb-1 text-sm">Téléphone</label>
            <input value={draft.contactPhone} onChange={(e) => setDraft({ ...draft, contactPhone: e.target.value })} className="w-full border px-3 py-2" />
          </div>
          <div>
            <label className="block mb-1 text-sm">Adresse</label>
            <input value={draft.contactAddress} onChange={(e) => setDraft({ ...draft, contactAddress: e.target.value })} className="w-full border px-3 py-2" />
          </div>
          <div>
            <label className="block mb-1 text-sm">Devise</label>
            <input value={draft.currency} onChange={(e) => setDraft({ ...draft, currency: e.target.value })} className="w-full border px-3 py-2" />
          </div>
          <div>
            <label className="block mb-1 text-sm">Langue</label>
            <input value={draft.language} onChange={(e) => setDraft({ ...draft, language: e.target.value })} className="w-full border px-3 py-2" />
          </div>
          <div>
            <label className="block mb-1 text-sm">SEO Title</label>
            <input value={draft.seoTitle} onChange={(e) => setDraft({ ...draft, seoTitle: e.target.value })} className="w-full border px-3 py-2" />
          </div>
          <div className="md:col-span-2">
            <label className="block mb-1 text-sm">SEO Description</label>
            <textarea value={draft.seoDescription} onChange={(e) => setDraft({ ...draft, seoDescription: e.target.value })} className="w-full border px-3 py-2" rows={3} />
          </div>
        </div>
      </div>
    </div>
  );
}
