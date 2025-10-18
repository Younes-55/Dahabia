import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { ImageIcon } from '../components/icons/ImageIcon';
import { PlusIcon } from '../components/icons/PlusIcon';
import { MinusIcon } from '../components/icons/MinusIcon';
import { TrashIcon } from '../components/icons/TrashIcon';
import { CartIcon } from '../components/icons/CartIcon';
import type { CartItem } from '../types';

interface CartPageProps {
  onProceedToCheckout: () => void;
  onStartShopping: () => void;
}

const CartPage: React.FC<CartPageProps> = ({ onProceedToCheckout, onStartShopping }) => {
  const { cartItems, updateQuantity, removeFromCart } = useContext(CartContext);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center h-full pt-16">
        <CartIcon className="w-24 h-24 text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold text-gray-700 mb-2">سلة التسوق فارغة</h2>
        <p className="text-gray-500 mb-6">أضف بعض المنتجات لبدء التسوق!</p>
        <button
          onClick={onStartShopping}
          className="bg-green-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-700 transition-colors"
        >
          ابدأ التسوق
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
       <h1 className="text-2xl font-bold text-gray-800 mb-4">سلة التسوق</h1>
      {cartItems.map((item) => (
        <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm flex items-center gap-4">
          <div className="w-20 h-20 bg-gray-100 rounded-md flex items-center justify-center flex-shrink-0">
            {item.images && item.images.length > 0 ? (
                <img src={item.images[0]} alt={item.name} className="w-full h-full object-contain p-1" />
            ) : (
                <ImageIcon className="w-10 h-10 text-gray-300" />
            )}
          </div>
          <div className="flex-grow">
            <h3 className="text-sm font-semibold text-gray-800">{item.name}</h3>
            <p className="text-xs text-gray-500">{item.weight}</p>
            <p className="text-sm font-bold text-green-700 mt-1">{item.price.toFixed(2)} د.م</p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="flex items-center gap-2">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-300" aria-label="Decrease quantity">
                    <MinusIcon className="w-4 h-4" />
                </button>
                <span className="font-bold w-5 text-center">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-300" aria-label="Increase quantity">
                    <PlusIcon className="w-4 h-4" />
                </button>
            </div>
            <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700" aria-label="Remove item">
                <TrashIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      ))}
       <div className="bg-white p-4 rounded-lg shadow-sm mt-6 sticky bottom-20">
            <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-medium text-gray-600">المجموع الإجمالي</span>
                <span className="text-2xl font-bold text-green-700">{totalPrice.toFixed(2)} د.م</span>
            </div>
            <button onClick={onProceedToCheckout} className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition-colors">
                إتمام الطلب
            </button>
        </div>
    </div>
  );
};

export default CartPage;