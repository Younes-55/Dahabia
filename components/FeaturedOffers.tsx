import React from 'react';
import type { Product } from '../types';
import ProductCard from './ProductCard';
import { ArrowRightIcon } from './icons/ArrowRightIcon';

interface FeaturedOffersProps {
  products: Product[];
  onProductSelect: (product: Product) => void;
}

const FeaturedOffers: React.FC<FeaturedOffersProps> = ({ products, onProductSelect }) => {
  const onSaleProducts = products.filter(p => p.onSale);

  if (onSaleProducts.length === 0) {
    return null;
  }

  return (
    <section className="bg-white p-4 rounded-lg shadow-sm mt-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">العروض المميزة</h2>
        <a href="#" className="flex items-center gap-1 text-sm font-semibold text-green-600 hover:underline">
          عرض الكل
          <ArrowRightIcon className="w-4 h-4" />
        </a>
      </div>
      <div className="flex overflow-x-auto pb-2 space-x-4 space-x-reverse">
        {onSaleProducts.map((product) => (
          <div key={product.id} onClick={() => onProductSelect(product)}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedOffers;