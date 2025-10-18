import React from 'react';

export const ProductCardSkeleton: React.FC = () => (
  <div className="bg-white rounded-lg shadow-sm overflow-hidden w-40 flex-shrink-0 animate-pulse">
    <div className="w-full h-32 bg-gray-200"></div>
    <div className="p-3 space-y-3">
      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
      <div className="flex justify-between items-center pt-2">
        <div className="h-5 bg-gray-200 rounded w-1/3"></div>
        <div className="w-9 h-9 bg-gray-200 rounded-full"></div>
      </div>
    </div>
  </div>
);

export const OrderCardSkeleton: React.FC = () => (
  <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col gap-3 animate-pulse">
    <div className="flex justify-between items-center border-b pb-3">
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded w-32"></div>
        <div className="h-3 bg-gray-200 rounded w-24"></div>
      </div>
      <div className="h-6 bg-gray-200 rounded-full w-20"></div>
    </div>
    <div className="flex items-center gap-2">
      <div className="w-10 h-10 bg-gray-200 rounded-md"></div>
      <div className="w-10 h-10 bg-gray-200 rounded-md"></div>
      <div className="w-10 h-10 bg-gray-200 rounded-md"></div>
    </div>
    <div className="flex justify-between items-center mt-2">
      <div className="h-4 bg-gray-200 rounded w-20"></div>
      <div className="h-6 bg-gray-200 rounded w-24"></div>
    </div>
    <div className="w-full mt-2 bg-gray-200 h-10 rounded-lg"></div>
  </div>
);


export const AddressCardSkeleton: React.FC = () => (
  <div className="bg-white p-4 rounded-lg shadow-sm animate-pulse">
    <div className="flex items-center gap-3">
        <div className="bg-gray-200 rounded-full w-14 h-14"></div>
        <div className="space-y-2 flex-grow">
            <div className="h-4 bg-gray-200 rounded w-1/3"></div>
            <div className="h-3 bg-gray-200 rounded w-2/3"></div>
        </div>
    </div>
  </div>
);


export const ProfileInfoSkeleton: React.FC = () => (
    <div className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-sm animate-pulse">
        <div className="w-16 h-16 bg-gray-200 rounded-full flex-shrink-0"></div>
        <div className="space-y-2 flex-grow">
          <div className="h-5 bg-gray-200 rounded w-1/2"></div>
          <div className="h-4 bg-gray-200 rounded w-2/3"></div>
        </div>
    </div>
);
