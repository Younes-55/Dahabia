import React from 'react';
import type { Order } from '../types';
import OrderProgressBar from '../components/OrderProgressBar';
import { MapIcon } from '../components/icons/MapIcon';
import { PhoneArrowUpRightIcon } from '../components/icons/PhoneArrowUpRightIcon';
import SubPageHeader from '../components/SubPageHeader';

interface OrderTrackingPageProps {
  order: Order;
  onBack: () => void;
}

const OrderTrackingPage: React.FC<OrderTrackingPageProps> = ({ order, onBack }) => {
  if (!order) {
    return <div>الطلب غير موجود.</div>;
  }
  
  const latestStatusEvent = order.trackingHistory[order.trackingHistory.length - 1];

  return (
    <div className="space-y-6">
      <SubPageHeader title={`تتبع الطلب #${order.id}`} onBack={onBack} />
      <div className="bg-white p-4 rounded-lg shadow-sm">
        <div className="flex justify-between items-center mb-4">
            <div>
                <p className="text-sm text-gray-500">آخر تحديث: {new Date(latestStatusEvent.date).toLocaleTimeString('ar-MA')}</p>
                <h1 className="text-xl font-bold text-gray-800">الطلب في الطريق</h1>
                <p className="text-sm text-gray-500">الوقت المقدر للوصول: 15 دقيقة</p>
            </div>
            <div className="bg-green-600 text-white rounded-full w-12 h-12 flex items-center justify-center">
                <MapIcon className="w-6 h-6" />
            </div>
        </div>
        <OrderProgressBar status={order.status} trackingHistory={order.trackingHistory} />
      </div>

       <div className="bg-white p-4 rounded-lg shadow-sm">
         <h2 className="font-bold text-gray-800 mb-3">ملخص الطلب</h2>
         <ul className="space-y-3">
            {order.items.map(item => (
                <li key={item.id} className="flex items-center gap-3 text-sm">
                    <img src={item.images[0]} alt={item.name} className="w-12 h-12 object-contain rounded-md border p-1 bg-white flex-shrink-0" />
                    <div className="flex-grow">
                        <p className="text-gray-800 font-medium">{item.name}</p>
                        <p className="text-gray-500 text-xs">الكمية: {item.quantity}</p>
                    </div>
                    <span className="font-semibold text-gray-800 shrink-0">{(item.price * item.quantity).toFixed(2)} د.م</span>
                </li>
            ))}
         </ul>
         <div className="border-t mt-3 pt-3 flex justify-between items-center">
            <span className="font-bold text-lg text-gray-800">المجموع</span>
            <span className="font-bold text-lg text-green-700">{order.total.toFixed(2)} د.م</span>
         </div>
      </div>

       <div className="bg-white p-4 rounded-lg shadow-sm flex justify-between items-center">
         <div>
            <h2 className="font-bold text-gray-800">عامل التوصيل</h2>
            <p className="text-sm text-gray-500">ياسين الراضي</p>
         </div>
         <button className="bg-gray-100 p-3 rounded-full hover:bg-gray-200">
            <PhoneArrowUpRightIcon className="w-6 h-6 text-gray-700" />
         </button>
       </div>

    </div>
  );
};

export default OrderTrackingPage;