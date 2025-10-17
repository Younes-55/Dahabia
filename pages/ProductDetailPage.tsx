import React, { useContext, useState } from 'react';
import type { Product } from '../types';
import { ImageIcon } from '../components/icons/ImageIcon';
import { PlusIcon } from '../components/icons/PlusIcon';
import { MinusIcon } from '../components/icons/MinusIcon';
import { CartContext } from '../context/CartContext';
import SubPageHeader from '../components/SubPageHeader';
import { useRating } from '../context/RatingContext';
import StarRating from '../components/StarRating';

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product, onBack }) => {
  const { addToCart } = useContext(CartContext);
  const { getUserRating, rateProduct } = useRating();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return <div>المنتج غير موجود.</div>;
  }
  
  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
        addToCart(product);
    }
    // Optionally show a confirmation and navigate back or stay
    onBack();
  };

  const currentUserRating = getUserRating(product.id);

  return (
    <div className="space-y-4">
      <SubPageHeader title={product.category} onBack={onBack} />
      <div className="p-4 bg-white rounded-lg shadow-sm">
        <div className="w-full h-64 bg-gray-100 rounded-md flex items-center justify-center mb-4">
          {product.image ? (
            <img src={product.image} alt={product.name} className="w-full h-full object-contain p-4" />
          ) : (
            <ImageIcon className="w-24 h-24 text-gray-300" />
          )}
        </div>
        <h1 className="text-2xl font-bold text-gray-800">{product.name}</h1>
        <p className="text-md text-gray-500 mt-1">{product.weight}</p>
        
        <div className="flex items-center gap-2 text-sm text-gray-600 my-3">
          <StarRating rating={product.rating} readOnly={true} size="md" />
          <span>{product.rating.toFixed(1)} من 5</span>
          <span className="text-gray-400">({product.ratingCount} تقييم)</span>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <p className="text-3xl font-bold text-green-700">{product.price.toFixed(2)} د.م</p>
          {product.onSale && product.originalPrice && (
            <p className="text-lg text-gray-400 line-through">{product.originalPrice.toFixed(2)} د.م</p>
          )}
        </div>
        
        <div className="flex items-center justify-between gap-4 mb-6">
            <span className="font-bold text-gray-700">الكمية</span>
            <div className="flex items-center gap-3">
                <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))} 
                    className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-300" 
                    aria-label="Decrease quantity"
                >
                    <MinusIcon className="w-5 h-5" />
                </button>
                <span className="font-bold text-xl w-8 text-center">{quantity}</span>
                <button 
                    onClick={() => setQuantity(q => q + 1)} 
                    className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-300" 
                    aria-label="Increase quantity"
                >
                    <PlusIcon className="w-5 h-5" />
                </button>
            </div>
        </div>

        <button 
          onClick={handleAddToCart}
          className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
        >
          <PlusIcon className="w-6 h-6" />
          <span>إضافة إلى السلة</span>
        </button>

        {product.description && (
          <div className="mt-6 border-t pt-4">
            <h2 className="text-lg font-bold mb-2">الوصف</h2>
            <p className="text-gray-600 whitespace-pre-line text-sm">{product.description}</p>
          </div>
        )}

        <div className="mt-6 border-t pt-4">
            <h2 className="text-lg font-bold mb-2 text-center">قيم هذا المنتج</h2>
            <div className="flex justify-center">
                <StarRating 
                    rating={currentUserRating} 
                    onRate={(newRating) => rateProduct(product.id, newRating)} 
                    size="lg"
                />
            </div>
            {currentUserRating > 0 && <p className="text-center text-sm text-green-700 mt-2">شكراً لتقييمك!</p>}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
