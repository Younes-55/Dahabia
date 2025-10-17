import React from 'react';
import ProductCard from '../components/ProductCard';
import { useWishlist } from '../context/WishlistContext';
import { products } from '../data/products';
import { HeartIcon } from '../components/icons/HeartIcon';
import SubPageHeader from '../components/SubPageHeader';
import type { Product } from '../types';

interface WishlistPageProps {
  onBack: () => void;
  onProductSelect: (product: Product) => void;
}

const WishlistPage: React.FC<WishlistPageProps> = ({ onBack, onProductSelect }) => {
  const { wishlist } = useWishlist();
  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  if (wishlistProducts.length === 0) {
    return (
      <>
        <SubPageHeader title="قائمة الأمنيات" onBack={onBack} />
        <div className="flex flex-col items-center justify-center text-center h-full pt-16">
          <HeartIcon className="w-24 h-24 text-gray-300 mb-4" />
          <h2 className="text-2xl font-bold text-gray-700 mb-2">قائمة الأمنيات فارغة</h2>
          <p className="text-gray-500">أضف المنتجات التي تعجبك للعودة إليها لاحقاً.</p>
        </div>
      </>
    );
  }

  return (
    <div className="space-y-4">
      <SubPageHeader title="قائمة الأمنيات" onBack={onBack} />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 p-2 justify-items-center">
        {wishlistProducts.map((product) => (
          <div key={product.id} onClick={() => onProductSelect(product)}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;