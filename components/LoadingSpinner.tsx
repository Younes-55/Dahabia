import React from 'react';
import { BasketIcon } from './icons/BasketIcon';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-700 text-white">
      <div className="relative flex items-center justify-center">
        <div className="absolute w-24 h-24 border-4 border-t-4 border-green-200 border-t-white rounded-full animate-spin"></div>
        <BasketIcon className="w-12 h-12 text-white" />
      </div>
      <h1 className="text-3xl font-bold tracking-wider mt-6">DAHABIA MARKET</h1>
      <p className="mt-2 text-green-200">...جاري التحميل</p>
    </div>
  );
};

export default LoadingSpinner;
