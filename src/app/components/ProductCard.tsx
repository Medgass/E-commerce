import { Link } from 'react-router';
import { ShoppingCart, Heart } from 'lucide-react';
import { Product, useCart } from '../context/CartContext';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    toast.success(`${product.name} ajouté au panier`);
  };

  return (
    <Link to={`/product/${product.id}`} className="group">
      <div className="relative overflow-hidden bg-gray-100 mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 space-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            className="flex items-center justify-center w-10 h-10 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
            onClick={(e) => {
              e.preventDefault();
              toast.success('Ajouté aux favoris');
            }}
          >
            <Heart className="w-5 h-5" />
          </button>
          <button
            className="flex items-center justify-center w-10 h-10 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
            onClick={handleAddToCart}
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
        <div className="absolute top-4 left-4">
          <span className="bg-black text-white text-xs px-3 py-1">
            {product.category}
          </span>
        </div>
      </div>
      <div className="space-y-1">
        <h3 className="group-hover:text-gray-600 transition-colors">
          {product.name}
        </h3>
        <p className="font-semibold">{product.price} DT</p>
      </div>
    </Link>
  );
}
