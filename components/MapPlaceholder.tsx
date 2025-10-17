import React from 'react';
import { MapPinIcon } from './icons/MapPinIcon';

const MapPlaceholder: React.FC = () => {
  return (
    <div className="bg-gray-200 rounded-lg h-40 flex flex-col items-center justify-center text-gray-500">
      <MapPinIcon className="w-12 h-12 mb-2" />
      <p className="font-semibold">سيتم عرض الخريطة هنا</p>
      <p className="text-sm">ميزة تحديد الموقع قيد التطوير</p>
    </div>
  );
};

export default MapPlaceholder;
