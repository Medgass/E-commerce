import { Link } from 'react-router';
import { ArrowRight, Truck, Shield, Star, RotateCcw } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { useHomepageSettings } from '../context/HomepageContext';
import { ProductCard } from './ProductCard';

export function Home() {
  const { products } = useProducts();
  const { settings: homeSettings } = useHomepageSettings();
  const featuredProducts = products.filter((product) => product.isFeatured);

  return (
    <div className="min-h-screen">
      {/* Intro */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-center sm:text-left">
            <img src="/إنت هي.png" alt="إنت هي" className="h-20 w-auto" />
            <h2 className="font-arabic-brand text-3xl sm:text-4xl text-gray-900" dir="rtl">إنت هي</h2>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative h-[600px] bg-gradient-to-r from-gray-900 to-gray-700 text-white">
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl mb-6">
              {homeSettings.heroTitle}
            </h1>
            <p className="text-xl mb-8 text-gray-200">
              {homeSettings.heroSubtitle}
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 hover:bg-gray-100 transition-colors"
            >
              {homeSettings.heroButtonText}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-white rounded-full mb-4">
                <Truck className="w-8 h-8" />
              </div>
              <h3 className="mb-2">Livraison Gratuite</h3>
              <p className="text-sm text-gray-600">Sur toutes les commandes de plus de 500 DT</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-white rounded-full mb-4">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="mb-2">Paiement Sécurisé</h3>
              <p className="text-sm text-gray-600">Transactions 100% sécurisées</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-white rounded-full mb-4">
                <RotateCcw className="w-8 h-8" />
              </div>
              <h3 className="mb-2">Retours Faciles</h3>
              <p className="text-sm text-gray-600">Retours gratuits sous 30 jours</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-white rounded-full mb-4">
                <Star className="w-8 h-8" />
              </div>
              <h3 className="mb-2">Qualité Premium</h3>
              <p className="text-sm text-gray-600">Produits de haute qualité garantis</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Produits Vedettes</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Découvrez notre sélection de produits les plus populaires et tendance de la saison.
            </p>
          </div>
          {featuredProducts.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 border border-gray-200">
              <p className="text-gray-500">
                Aucun produit vedette sélectionné. L'admin peut en ajouter depuis la gestion des produits.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          <div className="text-center mt-12">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 hover:bg-gray-800 transition-colors"
            >
              Voir Tous les Produits
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section id="collections" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Nos Collections</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explorez nos collections soigneusement sélectionnées pour chaque occasion.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative group overflow-hidden cursor-pointer">
              <img
                src={homeSettings.collection1Image}
                alt={homeSettings.collection1Title}
                className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-2xl mb-2">{homeSettings.collection1Title}</h3>
                  <p className="text-sm text-gray-200">{homeSettings.collection1Subtitle}</p>
                </div>
              </div>
            </div>
            <div className="relative group overflow-hidden cursor-pointer">
              <img
                src={homeSettings.collection2Image}
                alt={homeSettings.collection2Title}
                className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-2xl mb-2">{homeSettings.collection2Title}</h3>
                  <p className="text-sm text-gray-200">{homeSettings.collection2Subtitle}</p>
                </div>
              </div>
            </div>
            <div className="relative group overflow-hidden cursor-pointer">
              <img
                src={homeSettings.collection3Image}
                alt={homeSettings.collection3Title}
                className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-2xl mb-2">{homeSettings.collection3Title}</h3>
                  <p className="text-sm text-gray-200">{homeSettings.collection3Subtitle}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-4">Restez Informée</h2>
          <p className="text-gray-600 mb-8">
            Inscrivez-vous à notre newsletter pour recevoir les dernières nouveautés et offres exclusives.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-black text-white hover:bg-gray-800 transition-colors"
            >
              S'inscrire
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}