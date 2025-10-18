import React, { useState, useEffect } from 'react';
import type { CartItem, Address } from '../types';
import SubPageHeader from '../components/SubPageHeader';
import { MapPinIcon } from '../components/icons/MapPinIcon';
import { HomeModernIcon } from '../components/icons/HomeModernIcon';
import { BuildingOfficeIcon } from '../components/icons/BuildingOfficeIcon';
import { generateDeliveryEstimate } from '../utils/delivery';
import { ClockIcon } from '../components/icons/ClockIcon';

interface CheckoutPageProps {
  cartItems: CartItem[];
  totalPrice: number;
  shippingAddress: Address;
  onConfirmOrder: (estimatedDelivery: string) => void;
  onBackToCart: () => void;
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({ cartItems, totalPrice, shippingAddress, onConfirmOrder, onBackToCart }) => {
  const [deliveryEstimate, setDeliveryEstimate] = useState('');

  useEffect(() => {
    setDeliveryEstimate(generateDeliveryEstimate(shippingAddress));
  }, [shippingAddress]);
  
  return (
    <div className="space-y-4">
      <SubPageHeader title="إتمام الطلب" onBack={onBackToCart} />

      <div className="bg-white p-4 rounded-lg shadow-sm">
        <h2 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
          <MapPinIcon className="w-5 h-5 text-gray-500" />
          <span>عنوان الشحن</span>
        </h2>
        <div className="border-2 border-green-200 p-3 rounded-md bg-green-50/50">
            <div className="flex items-center gap-3">
              <div className="bg-white p-3 rounded-full border">
                {shippingAddress.type === 'home' ? <HomeModernIcon className="w-6 h-6 text-gray-600" /> : <BuildingOfficeIcon className="w-6 h-6 text-gray-600" />}
              </div>
              <div>
                <h3 className="font-bold text-gray-800 flex items-center gap-2">
                  {shippingAddress.type === 'home' ? 'المنزل' : 'العمل'}
                  {shippingAddress.isDefault && <span className="text-xs bg-green-100 text-green-700 font-medium px-2 py-0.5 rounded-full">الإفتراضي</span>}
                </h3>
                <p className="text-sm text-gray-600">{shippingAddress.street}, {shippingAddress.city}</p>
              </div>
            </div>
        </div>
        <p className="text-xs text-gray-500 mt-2 text-center">لتغيير العنوان، الرجاء الذهاب لصفحة <a href="#" className="text-green-600 hover:underline">العناوين</a> وتحديد العنوان الإفتراضي.</p>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm">
        <h2 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
            <ClockIcon className="w-5 h-5 text-gray-500" />
            <span>وقت التوصيل</span>
        </h2>
        <p className="text-green-700 font-bold text-center py-2 bg-green-50 rounded-md">{deliveryEstimate}</p>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm">
        <h2 className="font-bold text-gray-800 mb-3">ملخص الطلب</h2>
        <ul className="space-y-2 max-h-48 overflow-y-auto">
          {cartItems.map(item => (
            <li key={item.id} className="flex justify-between items-center text-sm">
              <span className="text-gray-600">{item.name} <span className="text-gray-400">(x{item.quantity})</span></span>
              <span className="font-medium text-gray-800">{(item.price * item.quantity).toFixed(2)} د.م</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm mt-6 sticky bottom-20">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-medium text-gray-600">المجموع الإجمالي</span>
          <span className="text-2xl font-bold text-green-700">{totalPrice.toFixed(2)} د.م</span>
        </div>
        <button onClick={() => onConfirmOrder(deliveryEstimate)} className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition-colors">
          تأكيد الطلب
        </button>
      </div>
    </div>
  );
};

export default CheckoutPage;