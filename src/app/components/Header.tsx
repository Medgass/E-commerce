import { Link } from 'react-router';
import { ShoppingCart, Menu, X, Search, Heart, User, LogOut } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useSiteSettings } from '../context/SiteSettingsContext';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getTotalItems } = useCart();
  const { user, logout } = useAuth();
  const { settings } = useSiteSettings();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img src={settings.logoPath} alt={settings.siteName} className="h-12 w-auto" />
            <span className="hidden lg:block text-sm tracking-wide">{settings.siteName}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="hover:text-gray-600 transition-colors">
              Accueil
            </Link>
            <Link to="/shop" className="hover:text-gray-600 transition-colors">
              Boutique
            </Link>
            <a href="#collections" className="hover:text-gray-600 transition-colors">
              Collections
            </a>
            <a href="#about" className="hover:text-gray-600 transition-colors">
              À Propos
            </a>
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <button className="hidden md:block hover:text-gray-600 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="hidden md:block hover:text-gray-600 transition-colors">
              <Heart className="w-5 h-5" />
            </button>
            <Link to="/cart" className="relative hover:text-gray-600 transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </Link>
            {user ? (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/account" className="hover:text-gray-600 transition-colors">
                  <User className="w-5 h-5" />
                </Link>
              </div>
            ) : (
              <Link to="/login" className="hidden md:block hover:text-gray-600 transition-colors">
                <User className="w-5 h-5" />
              </Link>
            )}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <nav className="px-4 py-4 space-y-3">
            <Link
              to="/"
              className="block py-2 hover:text-gray-600 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Accueil
            </Link>
            <Link
              to="/shop"
              className="block py-2 hover:text-gray-600 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Boutique
            </Link>
            <a
              href="#collections"
              className="block py-2 hover:text-gray-600 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Collections
            </a>
            <a
              href="#about"
              className="block py-2 hover:text-gray-600 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              À Propos
            </a>
            {user ? (
              <>
                <Link
                  to="/account"
                  className="block py-2 hover:text-gray-600 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Mon Compte
                </Link>
              </>
            ) : (
              <Link
                to="/login"
                className="block py-2 hover:text-gray-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Connexion
              </Link>
            )}
            <div className="flex gap-4 pt-2">
              <button className="hover:text-gray-600 transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button className="hover:text-gray-600 transition-colors">
                <Heart className="w-5 h-5" />
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}