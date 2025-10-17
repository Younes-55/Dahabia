import React from 'react';
import type { Product } from '../types';
import { products } from '../data/products';
import HeroBanner from '../components/HeroBanner';
import Categories from '../components/Categories';
import FeaturedOffers from '../components/FeaturedOffers';
import ProductCard from '../components/ProductCard';

interface HomePageProps {
  filteredProducts: Product[];
  isFiltered: boolean;
  onSignUpClick: () => void;
  onProductSelect: (product: Product) => void;
}

const HomePage: React.FC<HomePageProps> = ({ filteredProducts, isFiltered, onSignUpClick, onProductSelect }) => {
  const showDefaultView = !isFiltered;

  return (
    <div className="space-y-4">
      {showDefaultView && (
          <>
            <HeroBanner onSignUpClick={onSignUpClick} />
            <Categories />
            <FeaturedOffers products={products} onProductSelect={onProductSelect} />
          </>
      )}

      {isFiltered && filteredProducts.length > 0 && (
        <section className="mt-4">
            <h2 className="text-xl font-bold text-gray-800 px-4 py-2">نتائج البحث</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 p-2 justify-items-center">
                {filteredProducts.map((product) => (
                    <div key={product.id} onClick={() => onProductSelect(product)}>
                        <ProductCard product={product} />
                    </div>
                ))}
            </div>
        </section>
      )}

      {isFiltered && filteredProducts.length === 0 && (
         <div className="text-center p-8 bg-white rounded-lg shadow-sm mt-4">
            <h2 className="text-xl font-bold text-gray-700">لا توجد نتائج مطابقة</h2>
            <p className="text-gray-500 mt-2">المرجو المحاولة بكلمات بحث أخرى أو تعديل الفلترة.</p>
        </div>
      )}
      
      {showDefaultView && (
          Object.entries(products.reduce((acc, p) => {
            if (!acc[p.category]) acc[p.category] = [];
            acc[p.category].push(p);
            return acc;
          }, {} as Record<string, Product[]>)).map(([category, categoryProducts]) => (
             <section key={category} className="mt-4">
                <h2 className="text-xl font-bold text-gray-800 px-4 py-2">{category}</h2>
                <div className="flex overflow-x-auto pb-2 space-x-4 space-x-reverse p-2">
                    {categoryProducts.map((product) => (
                        <div key={product.id} onClick={() => onProductSelect(product)}>
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>
            </section>
          ))
      )}
    </div>
  );
};

export default HomePage;