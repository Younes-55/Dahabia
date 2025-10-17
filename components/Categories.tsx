import React from 'react';
import type { Category } from '../types';
import { BottleIcon } from './icons/BottleIcon';
import { CookieIcon } from './icons/CookieIcon';
import { CheeseIcon } from './icons/CheeseIcon';
import { CandyIcon } from './icons/CandyIcon';
import { AppleIcon } from './icons/AppleIcon';
import { DrumstickIcon } from './icons/DrumstickIcon';
import { FishIcon } from './icons/FishIcon';
import { SoapIcon } from './icons/SoapIcon';

const categories: Category[] = [
  { name: 'مشروبات غازية', icon: BottleIcon },
  { name: 'بسكويت', icon: CookieIcon },
  { name: 'حليب و مشتقاته', icon: CheeseIcon },
  { name: 'شكلاط و حلويات', icon: CandyIcon },
  { name: 'فواكه و خضر', icon: AppleIcon },
  { name: 'لحوم و دواجن', icon: DrumstickIcon },
  { name: 'سمك', icon: FishIcon },
  { name: 'تنظيف المنزل', icon: SoapIcon },
];

const Categories: React.FC = () => {
  return (
    <section className="bg-white p-4 rounded-lg shadow-sm mt-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">التصنيفات</h2>
        <a href="#" className="text-sm font-semibold text-green-600 hover:underline">
          عرض الكل
        </a>
      </div>
      <div className="flex overflow-x-auto pb-2 space-x-4 space-x-reverse">
        {categories.map((category) => (
          <div key={category.name} className="flex flex-col items-center flex-shrink-0 w-20 text-center cursor-pointer group">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-2 transition-transform duration-200 group-hover:scale-105">
              <category.icon className="w-8 h-8 text-green-700" />
            </div>
            <span className="text-xs font-medium text-gray-700">{category.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;