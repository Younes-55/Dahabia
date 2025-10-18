import React, { useState, useEffect } from 'react';
import { PackageIcon } from '../components/icons/PackageIcon';
import type { Order, OrderStatus } from '../types';
import { OrderCardSkeleton } from '../components/skeletons';

const getStatusClasses = (status: OrderStatus) => {
  switch (status) {
    case 'delivered':
      return 'bg-green-100 text-green-800';
    case 'shipped':
      return 'bg-blue-100 text-blue-800';
    case 'confirmed':
        return 'bg-indigo-100 text-indigo-800';
    case 'pending':
      return 'bg-yellow-100 text-yellow-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getStatusText = (status: OrderStatus) => {
    switch (status) {
      case 'delivered':
        return 'تم التوصيل';
      case 'shipped':
        return 'في الطريق';
      case 'confirmed':
        return 'تم التأكيد';
      case 'pending':
        return 'قيد المعالجة';
      default:
        return 'غير معروف';
    }
  };

interface OrderCardProps {
    order: Order;
    onSelect: (order: Order) => void;
}

const OrderCard: React.FC<OrderCardProps> = ({ order, onSelect }) => (
    <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col gap-3">
        <div className="flex justify-between items-center border-b pb-3">
            <div>
                <p className="font-bold text-gray-800">طلب رقم #{order.id}</p>
                <p className="text-sm text-gray-500">بتاريخ {order.date}</p>
            </div>
            <div className={`text-xs font-bold px-2 py-1 rounded-full ${getStatusClasses(order.status)}`}>
                {getStatusText(order.status)}
            </div>
        </div>
        <div className="flex items-center gap-2">
            {order.items.slice(0, 3).map(item => (
                <img key={item.id} src={item.images[0]} alt={item.name} className="w-10 h-10 object-contain rounded-md border p-1" />
            ))}
            {order.items.length > 3 && (
                <div className="w-10 h-10 bg-gray-100 rounded-md flex items-center justify-center text-xs font-bold text-gray-500">
                    +{order.items.length - 3}
                </div>
            )}
        </div>
        <div className="flex justify-between items-center mt-2">
            <span className="text-gray-600 font-medium">{order.items.length} منتجات</span>
            <span className="text-lg font-bold text-green-700">{order.total.toFixed(2)} د.م</span>
        </div>
        <button onClick={() => onSelect(order)} className="w-full mt-2 bg-gray-100 text-gray-700 font-bold py-2 rounded-lg hover:bg-gray-200 transition-colors text-sm">
            عرض التفاصيل
        </button>
    </div>
);

interface OrdersPageProps {
    orders: Order[];
    onOrderSelect: (order: Order) => void;
}

const OrdersPage: React.FC<OrdersPageProps> = ({ orders, onOrderSelect }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">طلباتي</h1>
        <OrderCardSkeleton />
        <OrderCardSkeleton />
        <OrderCardSkeleton />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center h-full pt-16">
        <PackageIcon className="w-24 h-24 text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold text-gray-700 mb-2">لا توجد طلبات بعد</h2>
        <p className="text-gray-500">ابدأ التسوق لإضافة أول طلب لك!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">طلباتي</h1>
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} onSelect={onOrderSelect} />
      ))}
    </div>
  );
};

export default OrdersPage;