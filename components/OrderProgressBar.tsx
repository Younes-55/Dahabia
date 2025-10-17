import React from 'react';
import type { OrderStatus, TrackingEvent } from '../types';

interface OrderProgressBarProps {
  status: OrderStatus;
  trackingHistory: TrackingEvent[];
}

const steps: OrderStatus[] = ['pending', 'confirmed', 'shipped', 'delivered'];
const stepLabels: { [key in OrderStatus]: string } = {
  pending: 'قيد المعالجة',
  confirmed: 'تم التأكيد',
  shipped: 'في الطريق',
  delivered: 'تم التوصيل',
};

const OrderProgressBar: React.FC<OrderProgressBarProps> = ({ status, trackingHistory }) => {
  const currentStepIndex = steps.indexOf(status);

  const getEventForStep = (step: OrderStatus) => trackingHistory.find(e => e.status === step);

  return (
    <div className="w-full pt-6">
      <div className="flex justify-between items-start relative">
        <div className="absolute top-4 left-0 right-0 h-1 bg-gray-300" style={{ margin: '0 10%' }}>
            <div 
                className="h-1 bg-green-600 transition-all duration-500" 
                style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
            ></div>
        </div>

        {steps.map((step, index) => {
          const isActive = index <= currentStepIndex;
          const event = getEventForStep(step);
          return (
            <div key={step} className="z-10 flex flex-col items-center text-center w-1/4">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors duration-300 ${
                    isActive ? 'bg-green-600 border-green-600 text-white' : 'bg-white border-gray-300 text-gray-400'
                  }`}
                >
                  {index < currentStepIndex ? '✓' : ''}
                </div>
                <p className={`text-xs mt-2 font-medium ${isActive ? 'text-green-700' : 'text-gray-500'}`}>
                    {stepLabels[step as OrderStatus]}
                </p>
                {event && isActive && (
                    <p className="text-xs text-gray-400 mt-1 h-4">
                        {new Date(event.date).toLocaleTimeString('ar-MA', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderProgressBar;