import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router';
import { ArrowLeft, Plus, Trash2, Edit } from 'lucide-react';
import { toast } from 'sonner';

interface Category {
  id: string;
  name: string;
  parentId: string;
  description: string;
  image: string;
  displayOrder: number;
}

const STORAGE_KEY = 'categories';

export function AdminCategories() {
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    parentId: '',
    description: '',
    image: '',
    displayOrder: '1',
  });

  useEffect(() => {
    if (!isAdmin()) {
      navigate('/');
    }
  }, [isAdmin, navigate]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
  }, [categories]);

  const sortedCategories = useMemo(
    () => [...categories].sort((a, b) => a.displayOrder - b.displayOrder),
    [categories]
  );

  if (!isAdmin()) {
    return null;
  }

  const resetForm = () => {
    setFormData({
      name: '',
      parentId: '',
      description: '',
      image: '',
      displayOrder: '1',
    });
    setEditingId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const payload: Category = {
      id: editingId ?? `CAT-${Date.now()}`,
      name: formData.name.trim(),
      parentId: formData.parentId,
      description: formData.description.trim(),
      image: formData.image.trim(),
      displayOrder: Number(formData.displayOrder),
    };

    if (editingId) {
      setCategories((prev) =>
        prev.map((category) => (category.id === editingId ? payload : category))
      );
      toast.success('Catégorie mise à jour');
    } else {
      setCategories((prev) => [...prev, payload]);
      toast.success('Catégorie ajoutée');
    }

    resetForm();
  };

  const handleEdit = (category: Category) => {
    setEditingId(category.id);
    setFormData({
      name: category.name,
      parentId: category.parentId,
      description: category.description,
      image: category.image,
      displayOrder: String(category.displayOrder),
    });
  };

  const handleDelete = (categoryId: string) => {
    setCategories((prev) => prev.filter((category) => category.id !== categoryId));
    toast.success('Catégorie supprimée');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/admin" className="inline-flex items-center gap-2 mb-8 hover:text-gray-600 transition-colors">
          <ArrowLeft className="w-5 h-5" />
          Retour au Dashboard
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 bg-white shadow-lg p-6 h-fit">
            <h1 className="text-2xl mb-4">Gestion des catégories</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block mb-1 text-sm">Nom</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border border-gray-300 px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block mb-1 text-sm">Sous-catégorie de</label>
                <select
                  value={formData.parentId}
                  onChange={(e) => setFormData({ ...formData, parentId: e.target.value })}
                  className="w-full border border-gray-300 px-3 py-2"
                >
                  <option value="">Aucune (catégorie principale)</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block mb-1 text-sm">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full border border-gray-300 px-3 py-2"
                  rows={3}
                />
              </div>
              <div>
                <label className="block mb-1 text-sm">Image (URL)</label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full border border-gray-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block mb-1 text-sm">Ordre d'affichage</label>
                <input
                  type="number"
                  value={formData.displayOrder}
                  onChange={(e) => setFormData({ ...formData, displayOrder: e.target.value })}
                  className="w-full border border-gray-300 px-3 py-2"
                  min="1"
                  required
                />
              </div>

              <div className="flex gap-2">
                <button type="submit" className="flex-1 bg-black text-white py-2 hover:bg-gray-800 transition-colors">
                  <span className="inline-flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    {editingId ? 'Mettre à jour' : 'Ajouter'}
                  </span>
                </button>
                {editingId && (
                  <button type="button" onClick={resetForm} className="flex-1 border border-gray-300 py-2">
                    Annuler
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="lg:col-span-2 bg-white shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left px-4 py-3">Nom</th>
                  <th className="text-left px-4 py-3">Parent</th>
                  <th className="text-left px-4 py-3">Ordre</th>
                  <th className="text-left px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {sortedCategories.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                      Aucune catégorie pour le moment.
                    </td>
                  </tr>
                ) : (
                  sortedCategories.map((category) => {
                    const parent = categories.find((item) => item.id === category.parentId);
                    return (
                      <tr key={category.id} className="border-b">
                        <td className="px-4 py-3">{category.name}</td>
                        <td className="px-4 py-3 text-gray-600">{parent ? parent.name : '-'}</td>
                        <td className="px-4 py-3">{category.displayOrder}</td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <button onClick={() => handleEdit(category)} className="p-2 hover:bg-gray-100">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleDelete(category.id)} className="p-2 hover:bg-red-50 text-red-600">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
