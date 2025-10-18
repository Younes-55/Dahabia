import React, { useState, useEffect } from 'react';
import type { Product } from '../types';
import HeroBanner from '../components/HeroBanner';
import Categories from '../components/Categories';
import FeaturedOffers from '../components/FeaturedOffers';
import ProductCard from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/skeletons';
import { SearchIcon } from '../components/icons/SearchIcon';

interface HomePageProps {
  products: Product[];
  filteredProducts: Product[];
  isFiltered: boolean;
  onSignUpClick: () => void;
  onProductSelect: (product: Product) => void;
  onCategorySelect: (categoryName: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ products, filteredProducts, isFiltered, onSignUpClick, onProductSelect, onCategorySelect }) => {
  const [isLoading, setIsLoading] = useState(true);
  const showDefaultView = !isFiltered;

  // Simulate loading on initial load and when filters change
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000); // Simulate network delay
    return () => clearTimeout(timer);
  }, [isFiltered]);

  const renderProductSkeletons = (count: number, className: string) => (
    <div className={className}>
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );

  return (
    <div className="space-y-4">
      {showDefaultView && (
          <>
            <HeroBanner onSignUpClick={onSignUpClick} />
            <Categories onCategorySelect={onCategorySelect} />
            <FeaturedOffers products={products} onProductSelect={onProductSelect} />
          </>
      )}

      {isFiltered && (
        <section className="mt-4">
            <h2 className="text-xl font-bold text-gray-800 px-4 py-2">نتائج البحث</h2>
            {isLoading ? (
              renderProductSkeletons(8, "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 p-2 justify-items-center")
            ) : filteredProducts.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 p-2 justify-items-center">
                    {filteredProducts.map((product) => (
                        <div key={product.id} onClick={() => onProductSelect(product)}>
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>
            ) : (
                 <div className="flex flex-col items-center justify-center text-center p-8 bg-white rounded-lg shadow-sm mt-4">
                    <SearchIcon className="w-20 h-20 text-gray-300 mb-4" />
                    <h2 className="text-xl font-bold text-gray-700">لم يتم العثور على منتجات تطابق بحثك</h2>
                    <p className="text-gray-500 mt-2">حاول استخدام كلمات مختلفة أو قم بإزالة الفلاتر.</p>
                </div>
            )}
        </section>
      )}
      
      {showDefaultView && (
          // FIX: Use a generic parameter for `reduce` to ensure correct type inference for the accumulator. This resolves the issue where `categoryProducts` was inferred as `unknown`.
          Object.entries(products.reduce<Record<string, Product[]>>((acc, p) => {
            if (!acc[p.category]) acc[p.category] = [];
            acc[p.category].push(p);
            return acc;
          }, {})).map(([category, categoryProducts]) => (
             <section key={category} className="mt-4">
                <h2 className="text-xl font-bold text-gray-800 px-4 py-2">{category}</h2>
                {isLoading ? (
                  renderProductSkeletons(4, "flex overflow-x-auto pb-2 space-x-4 space-x-reverse p-2")
                ) : (
                  <div className="flex overflow-x-auto pb-2 space-x-4 space-x-reverse p-2">
                      {categoryProducts.map((product) => (
                          <div key={product.id} onClick={() => onProductSelect(product)}>
                              <ProductCard product={product} />
                          </div>
                      ))}
                  </div>
                )}
            </section>
          ))
      )}
    </div>
  );
};

export default HomePage;