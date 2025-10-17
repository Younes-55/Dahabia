import React, { useContext } from 'react';
import type { Product } from './types';
import { CartContext } from './context/CartContext';
import { ImageIcon } from './components/icons/ImageIcon';
import { PlusIcon } from './components/icons/PlusIcon';
import { useWishlist } from './context/WishlistContext';
import { HeartIcon } from './components/icons/HeartIcon';
import { HeartFilledIcon } from './components/icons/HeartFilledIcon';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();

  const isWished = isInWishlist(product.id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click
    if (isWished) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden flex flex-col justify-between w-40 flex-shrink-0">
      <div className="relative">
        <div className="w-full h-32 bg-gray-100 flex items-center justify-center">
            {product.image ? (
                <img src={product.image} alt={product.name} className="w-full h-full object-contain p-2" />
            ) : (
                <ImageIcon className="w-12 h-12 text-gray-300" />
            )}
        </div>
        {product.onSale && product.originalPrice && (
          <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">
            - {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
          </div>
        )}
        <button 
            onClick={handleWishlistToggle}
            className="absolute top-2 right-2 bg-white/70 p-1.5 rounded-full text-red-500 hover:bg-white transition-colors"
            aria-label={isWished ? "Remove from wishlist" : "Add to wishlist"}
        >
            {isWished ? <HeartFilledIcon className="w-5 h-5" /> : <HeartIcon className="w-5 h-5" />}
        </button>
      </div>
      <div className="p-3 flex flex-col flex-grow">
        <h3 className="text-sm font-semibold text-gray-800 flex-grow" style={{ minHeight: '40px' }}>{product.name}</h3>
        <p className="text-xs text-gray-500 mt-1">{product.weight}</p>
        <div className="flex justify-between items-center mt-3">
          <div>
            <p className="text-base font-bold text-green-700">{product.price.toFixed(2)} د.م</p>
            {product.onSale && product.originalPrice && (
              <p className="text-xs text-gray-400 line-through">{product.originalPrice.toFixed(2)} د.م</p>
            )}
          </div>
          <button 
            onClick={() => addToCart(product)}
            className="w-9 h-9 bg-green-100 text-green-700 rounded-full flex items-center justify-center hover:bg-green-200 transition-colors"
            aria-label={`Add ${product.name} to cart`}
          >
            <PlusIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;