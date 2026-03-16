import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router';
import { useEffect } from 'react';
import {
  Package,
  ShoppingBag,
  Image,
  Users,
  CreditCard,
  Truck,
  TicketPercent,
  BarChart3,
  Settings,
  Shield,
  FolderTree,
  LayoutDashboard,
} from 'lucide-react';

export function AdminDashboard() {
  const { isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAdmin()) {
      navigate('/');
    }
  }, [isAdmin, navigate]);

  if (!isAdmin()) {
    return null;
  }

  const modules = [
    {
      title: 'Gestion des produits',
      description:
        'Ajouter, modifier, supprimer des produits, variantes, prix, promotions et suivi du stock.',
      icon: Package,
      href: '/admin/products',
      available: true,
    },
    {
      title: 'Gestion des catégories',
      description:
        'Créer des catégories/sous-catégories, gérer image, description et ordre d’affichage.',
      icon: FolderTree,
      href: '/admin/categories',
      available: true,
    },
    {
      title: 'Gestion des commandes',
      description:
        'Liste complète des commandes, détails, statut, suivi de livraison et facturation.',
      icon: ShoppingBag,
      href: '/admin/orders',
      available: true,
    },
    {
      title: 'Gestion des clients',
      description:
        'Voir les clients, leurs informations, historiques de commandes et gestion des comptes.',
      icon: Users,
      href: '/admin/clients',
      available: true,
    },
    {
      title: 'Gestion des paiements',
      description:
        'Activer/désactiver les moyens de paiement, suivre les transactions et remboursements.',
      icon: CreditCard,
      href: '/admin/payments',
      available: true,
    },
    {
      title: 'Gestion de la livraison',
      description:
        'Configurer zones, frais, transporteurs et suivi des expéditions.',
      icon: Truck,
      href: '/admin/shipping',
      available: true,
    },
    {
      title: 'Promotions et coupons',
      description:
        'Créer des codes promo, définir remises, validité et limites d’utilisation.',
      icon: TicketPercent,
      href: '/admin/coupons',
      available: true,
    },
    {
      title: 'Contenu du site',
      description:
        'Modifier la page d’accueil, bannières, sliders, menus et pages de contenu.',
      icon: Image,
      href: '/admin/homepage',
      available: true,
    },
    {
      title: 'Statistiques et rapports',
      description:
        'Suivre ventes, revenus, commandes, produits les plus vendus et activité globale.',
      icon: BarChart3,
      href: '/admin/reports',
      available: true,
    },
    {
      title: 'Paramètres du site',
      description:
        'Configurer nom, logo, langues, devises, SEO et emails automatiques.',
      icon: Settings,
      href: '/admin/settings',
      available: true,
    },
    {
      title: 'Sécurité et accès',
      description:
        'Connexion sécurisée, rôles (admin/gestionnaire/support) et historique des activités.',
      icon: Shield,
      href: '/admin/security',
      available: true,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-black text-white text-sm mb-4">
            <LayoutDashboard className="w-4 h-4" />
            Administration
          </div>
          <h1 className="text-4xl mb-2">Tableau de Bord Administrateur</h1>
          <p className="text-gray-600 max-w-4xl">
            Le panneau d’administration permet de contrôler toutes les opérations de la plateforme e-commerce depuis une interface unique.
            Après connexion sécurisée, l’administrateur accède aux informations essentielles: commandes, clients, produits,
            contenu, sécurité et statistiques générales du site.
          </p>
        </div>

        <div className="bg-white p-6 shadow-lg mb-8">
          <h2 className="text-2xl mb-3">Description générale</h2>
          <p className="text-gray-700">
            L’objectif est de permettre une gestion rapide, efficace et organisée de toute la boutique:
            pilotage des produits, commandes, clients, paiements, livraisons, promotions et paramètres globaux,
            avec une vue centralisée de l’activité de la plateforme.
          </p>
        </div>

        <h2 className="text-2xl mb-4">Fonctionnalités principales</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module) => {
            const Icon = module.icon;
            const CardTag = module.available ? Link : 'div';
            const cardProps = module.available
              ? { to: module.href }
              : { role: 'article' as const };

            return (
              <CardTag
                key={module.title}
                {...cardProps}
                className={`bg-white p-6 shadow-lg group ${
                  module.available
                    ? 'hover:shadow-xl transition-shadow cursor-pointer'
                    : 'opacity-85'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span
                    className={`text-xs px-2 py-1 ${
                      module.available
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {module.available ? 'Disponible' : 'À développer'}
                  </span>
                </div>
                <h3 className="text-xl mb-2">{module.title}</h3>
                <p className="text-gray-600 text-sm">{module.description}</p>
              </CardTag>
            );
          })}
        </div>
      </div>
    </div>
  );
}
