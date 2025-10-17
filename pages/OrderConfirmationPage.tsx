import React from 'react';
import type { Order } from '../types';
import { CheckCircleIcon } from '../components/icons/CheckCircleIcon';
import { PackageIcon } from '../components/icons/PackageIcon';
import { HomeIcon } from '../components/icons/HomeIcon';
import { CalendarIcon } from '../components/icons/CalendarIcon';
import { MapPinIcon } from '../components/icons/MapPinIcon';

interface OrderConfirmationPageProps {
  order: Order;
  onTrackOrder: (order: Order) => void;
  onGoHome: () => void;
}

const OrderConfirmationPage: React.FC<OrderConfirmationPageProps> = ({ order, onTrackOrder, onGoHome }) => {
  if (!order) {
    return (
        <div className="flex flex-col items-center justify-center text-center h-full pt-16">
            <h2 className="text-2xl font-bold text-gray-700 mb-2">حدث خطأ ما</h2>
            <p className="text-gray-500">لم نتمكن من العثور على تفاصيل طلبك.</p>
            <button onClick={onGoHome} className="mt-6 bg-green-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-700 transition-colors">
                العودة إلى الرئيسية
            </button>
      </div>
    );
  }

  const getEstimatedDeliveryDate = (orderDate: string) => {
    const date = new Date(orderDate);
    date.setDate(date.getDate() + 3); // Add 3 days for delivery
    return date.toLocaleDateString('ar-MA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  const estimatedDelivery = getEstimatedDeliveryDate(order.date);

  return (
    <div className="space-y-4">
      <div className="bg-white p-6 rounded-lg shadow-sm flex flex-col items-center text-center">
        <CheckCircleIcon className="w-20 h-20 text-green-500 mb-4" />
        <h1 className="text-2xl font-bold text-gray-800">تم تأكيد طلبك بنجاح!</h1>
        <p className="text-gray-500 mt-2">شكراً لك على التسوق معنا.</p>
        <p className="font-bold text-lg mt-1">رقم الطلب: #{order.id}</p>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm text-right">
         <h2 className="font-bold text-gray-800 mb-3">ملخص الطلب</h2>
         <ul className="space-y-2 max-h-40 overflow-y-auto">
            {order.items.map(item => (
                <li key={item.id} className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">{item.name} <span className="text-gray-400">(x{item.quantity})</span></span>
                    <span className="font-medium text-gray-800">{(item.price * item.quantity).toFixed(2)} د.م</span>
                </li>
            ))}
         </ul>
         <div className="border-t mt-3 pt-3 flex justify-between items-center">
            <span className="font-bold text-lg text-gray-800">المجموع</span>
            <span className="font-bold text-lg text-green-700">{order.total.toFixed(2)} د.م</span>
         </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm text-right space-y-4">
        <div>
          <h2 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-gray-500" />
            <span>موعد التوصيل المتوقع</span>
          </h2>
          <p className="text-gray-600 mr-7">{estimatedDelivery}</p>
        </div>
        {order.shippingAddress && (
          <div className="border-t pt-4">
            <h2 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
              <MapPinIcon className="w-5 h-5 text-gray-500" />
              <span>عنوان الشحن</span>
            </h2>
            <div className="text-sm text-gray-600 mr-7">
              <p>{order.shippingAddress.street}</p>
              <p>{order.shippingAddress.city}</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mt-4">
        <button onClick={() => onTrackOrder(order)} className="w-full flex-1 bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
            <PackageIcon className="w-5 h-5"/>
            <span>تتبع الطلب</span>
        </button>
        <button onClick={onGoHome} className="w-full flex-1 bg-gray-100 text-gray-700 font-bold py-3 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
            <HomeIcon className="w-5 h-5"/>
            <span>العودة إلى الرئيسية</span>
        </button>
      </div>

    </div>
  );
};

export default OrderConfirmationPage;
