import React from 'react';
import { categories } from '../data/categories';

interface CategoriesProps {
    onCategorySelect: (categoryName: string) => void;
}

const Categories: React.FC<CategoriesProps> = ({ onCategorySelect }) => {
  return (
    <section className="bg-white p-4 rounded-lg shadow-sm mt-4">
      <h2 className="text-xl font-bold text-gray-800 mb-4">التصنيفات</h2>
      <div className="grid grid-cols-4 gap-3">
        {categories.map((category) => (
          <div 
            key={category.name} 
            onClick={() => onCategorySelect(category.name)}
            className={`p-2 rounded-lg flex flex-col items-center justify-center text-center cursor-pointer group aspect-square transition-transform duration-200 hover:scale-105 active:scale-95 ${category.color}`}
          >
            <category.icon className={`w-10 h-10 ${category.iconColor}`} />
            <span className="text-xs font-bold text-gray-700 mt-2">{category.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;