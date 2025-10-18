import React from 'react';
import SubPageHeader from '../components/SubPageHeader';
import ProductCard from '../components/ProductCard';
import type { Product } from '../types';
import { SearchIcon } from '../components/icons/SearchIcon';

interface CategoryProductsPageProps {
  products: Product[];
  categoryName: string;
  onBack: () => void;
  onProductSelect: (product: Product) => void;
}

const CategoryProductsPage: React.FC<CategoryProductsPageProps> = ({ products, categoryName, onBack, onProductSelect }) => {
  const categoryProducts = products.filter(p => p.category === categoryName);

  return (
    <div className="space-y-4">
      <SubPageHeader title={categoryName} onBack={onBack} />
      
      {categoryProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center p-8 bg-white rounded-lg shadow-sm mt-4">
            <SearchIcon className="w-20 h-20 text-gray-300 mb-4" />
            <h2 className="text-xl font-bold text-gray-700">لا توجد منتجات في هذا التصنيف حالياً</h2>
            <p className="text-gray-500 mt-2">جرب تصفح تصنيفات أخرى.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 p-2 justify-items-center">
          {categoryProducts.map((product) => (
            <div key={product.id} onClick={() => onProductSelect(product)}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryProductsPage;
