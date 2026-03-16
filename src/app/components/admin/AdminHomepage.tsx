import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  HomePageSettings,
  useHomepageSettings,
} from '../../context/HomepageContext';
import { useNavigate, Link } from 'react-router';
import { ArrowLeft, Save, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

export function AdminHomepage() {
  const { isAdmin } = useAuth();
  const { settings, saveSettings, resetSettings } = useHomepageSettings();
  const navigate = useNavigate();
  const [draftSettings, setDraftSettings] = useState<HomePageSettings>(settings);

  useEffect(() => {
    setDraftSettings(settings);
  }, [settings]);

  if (!isAdmin()) {
    navigate('/');
    return null;
  }

  const handleSave = () => {
    saveSettings(draftSettings);
    toast.success('Paramètres de la page d\'accueil sauvegardés');
  };

  const handleReset = () => {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser aux valeurs par défaut ?')) {
      resetSettings();
      toast.success('Paramètres réinitialisés');
    }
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

        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl mb-2">Personnalisation Page d'Accueil</h1>
            <p className="text-gray-600">Modifiez les textes et images de votre page d'accueil</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleReset}
              className="px-6 py-3 border border-gray-300 hover:bg-gray-50 transition-colors"
            >
              Réinitialiser
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 bg-black text-white px-6 py-3 hover:bg-gray-800 transition-colors"
            >
              <Save className="w-5 h-5" />
              Sauvegarder
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {/* Hero Section */}
          <div className="bg-white p-6 shadow-lg">
            <h2 className="text-2xl mb-6 flex items-center gap-2">
              <ImageIcon className="w-6 h-6" />
              Section Hero (Bannière principale)
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block mb-2 text-sm">Titre principal</label>
                <input
                  type="text"
                  value={draftSettings.heroTitle}
                  onChange={(e) =>
                    setDraftSettings({ ...draftSettings, heroTitle: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              <div>
                <label className="block mb-2 text-sm">Sous-titre</label>
                <textarea
                  value={draftSettings.heroSubtitle}
                  onChange={(e) =>
                    setDraftSettings({ ...draftSettings, heroSubtitle: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
                  rows={3}
                />
              </div>
              <div>
                <label className="block mb-2 text-sm">Texte du bouton</label>
                <input
                  type="text"
                  value={draftSettings.heroButtonText}
                  onChange={(e) =>
                    setDraftSettings({ ...draftSettings, heroButtonText: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
            </div>
          </div>

          {/* Collection 1 */}
          <div className="bg-white p-6 shadow-lg">
            <h2 className="text-2xl mb-6">Collection 1</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block mb-2 text-sm">Titre</label>
                  <input
                    type="text"
                    value={draftSettings.collection1Title}
                    onChange={(e) =>
                      setDraftSettings({ ...draftSettings, collection1Title: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm">Sous-titre</label>
                  <input
                    type="text"
                    value={draftSettings.collection1Subtitle}
                    onChange={(e) =>
                      setDraftSettings({ ...draftSettings, collection1Subtitle: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm">URL de l'image</label>
                  <input
                    type="url"
                    value={draftSettings.collection1Image}
                    onChange={(e) =>
                      setDraftSettings({ ...draftSettings, collection1Image: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
              </div>
              <div>
                <label className="block mb-2 text-sm">Aperçu</label>
                <img
                  src={draftSettings.collection1Image}
                  alt="Collection 1"
                  className="w-full h-64 object-cover"
                  onError={(e) => {
                    e.currentTarget.src = 'https://via.placeholder.com/400x300?text=Image+non+disponible';
                  }}
                />
              </div>
            </div>
          </div>

          {/* Collection 2 */}
          <div className="bg-white p-6 shadow-lg">
            <h2 className="text-2xl mb-6">Collection 2</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block mb-2 text-sm">Titre</label>
                  <input
                    type="text"
                    value={draftSettings.collection2Title}
                    onChange={(e) =>
                      setDraftSettings({ ...draftSettings, collection2Title: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm">Sous-titre</label>
                  <input
                    type="text"
                    value={draftSettings.collection2Subtitle}
                    onChange={(e) =>
                      setDraftSettings({ ...draftSettings, collection2Subtitle: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm">URL de l'image</label>
                  <input
                    type="url"
                    value={draftSettings.collection2Image}
                    onChange={(e) =>
                      setDraftSettings({ ...draftSettings, collection2Image: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
              </div>
              <div>
                <label className="block mb-2 text-sm">Aperçu</label>
                <img
                  src={draftSettings.collection2Image}
                  alt="Collection 2"
                  className="w-full h-64 object-cover"
                  onError={(e) => {
                    e.currentTarget.src = 'https://via.placeholder.com/400x300?text=Image+non+disponible';
                  }}
                />
              </div>
            </div>
          </div>

          {/* Collection 3 */}
          <div className="bg-white p-6 shadow-lg">
            <h2 className="text-2xl mb-6">Collection 3</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block mb-2 text-sm">Titre</label>
                  <input
                    type="text"
                    value={draftSettings.collection3Title}
                    onChange={(e) =>
                      setDraftSettings({ ...draftSettings, collection3Title: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm">Sous-titre</label>
                  <input
                    type="text"
                    value={draftSettings.collection3Subtitle}
                    onChange={(e) =>
                      setDraftSettings({ ...draftSettings, collection3Subtitle: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm">URL de l'image</label>
                  <input
                    type="url"
                    value={draftSettings.collection3Image}
                    onChange={(e) =>
                      setDraftSettings({ ...draftSettings, collection3Image: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
              </div>
              <div>
                <label className="block mb-2 text-sm">Aperçu</label>
                <img
                  src={draftSettings.collection3Image}
                  alt="Collection 3"
                  className="w-full h-64 object-cover"
                  onError={(e) => {
                    e.currentTarget.src = 'https://via.placeholder.com/400x300?text=Image+non+disponible';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
