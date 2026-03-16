import { useParams, Link } from 'react-router';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Heart, ArrowLeft, Truck, RotateCcw, Shield } from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';

export function ProductDetail() {
  const { id } = useParams();
  const { products } = useProducts();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl mb-4">Produit non trouvé</h2>
          <Link to="/shop" className="text-black underline">
            Retour à la boutique
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    toast.success(`${quantity} × ${product.name} ajouté au panier`);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/shop" className="inline-flex items-center gap-2 mb-8 hover:text-gray-600 transition-colors">
          <ArrowLeft className="w-5 h-5" />
          Retour à la boutique
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="space-y-4">
            <div className="bg-gray-100">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-[600px] object-cover"
              />
            </div>
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <span className="inline-block bg-gray-100 text-sm px-4 py-1 mb-4">
                {product.category}
              </span>
              <h1 className="text-4xl mb-4">{product.name}</h1>
              <p className="text-3xl font-semibold mb-6">{product.price} DT</p>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Quantity */}
            <div>
              <label className="block mb-2">Quantité</label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border border-gray-300 hover:border-black transition-colors"
                >
                  -
                </button>
                <span className="text-xl w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 border border-gray-300 hover:border-black transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button
                onClick={handleAddToCart}
                className="w-full bg-black text-white py-4 hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Ajouter au Panier
              </button>
              <button
                onClick={() => toast.success('Ajouté aux favoris')}
                className="w-full border border-black py-4 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
              >
                <Heart className="w-5 h-5" />
                Ajouter aux Favoris
              </button>
            </div>

            {/* Features */}
            <div className="border-t pt-6 space-y-4">
              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Livraison Gratuite</p>
                  <p className="text-sm text-gray-600">
                    Livraison gratuite pour toute commande de plus de 500 DT
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <RotateCcw className="w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Retours Faciles</p>
                  <p className="text-sm text-gray-600">
                    Retours gratuits sous 30 jours
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Paiement Sécurisé</p>
                  <p className="text-sm text-gray-600">
                    Transactions 100% sécurisées
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}