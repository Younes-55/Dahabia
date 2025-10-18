import React, { useState } from 'react';
import SubPageHeader from '../components/SubPageHeader';
import { categories } from '../data/categories';
import { ImageIcon } from '../components/icons/ImageIcon';
import type { Product } from '../types';
import { PlusIcon } from '../components/icons/PlusIcon';

type NewProductData = Omit<Product, 'id' | 'rating' | 'ratingCount'>;

interface ControlPanelPageProps {
  onBack: () => void;
  onAddProduct: (productData: NewProductData) => void;
}

const ControlPanelPage: React.FC<ControlPanelPageProps> = ({ onBack, onAddProduct }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [weight, setWeight] = useState('');
  const [category, setCategory] = useState(categories[0]?.name || '');
  const [onSale, setOnSale] = useState(false);
  const [images, setImages] = useState<string[]>([]);

  const resetForm = () => {
    setName('');
    setPrice('');
    setOriginalPrice('');
    setWeight('');
    setCategory(categories[0]?.name || '');
    setOnSale(false);
    setImages([]);
    const fileInput = document.getElementById('image-upload') as HTMLInputElement;
    if (fileInput) fileInput.value = '';
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const fileArray = Array.from(files);
      const readerPromises = fileArray.map(file => {
        return new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            resolve(reader.result as string);
          };
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      });

      Promise.all(readerPromises).then(newImages => {
        setImages(prev => [...prev, ...newImages]);
      });
    }
  };
  
  const handleRemoveImage = (indexToRemove: number) => {
    setImages(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !weight || !category || images.length === 0) {
      alert('الرجاء ملء جميع الحقول الإجبارية وتحميل صورة واحدة على الأقل.');
      return;
    }
    
    onAddProduct({
      name,
      price: parseFloat(price),
      originalPrice: onSale && originalPrice ? parseFloat(originalPrice) : undefined,
      weight,
      images,
      category,
      onSale,
    });

    alert('تمت إضافة المنتج بنجاح!');
    resetForm();
  };

  return (
    <div className="space-y-4">
      <SubPageHeader title="لوحة التحكم" onBack={onBack} />
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-xl font-bold text-gray-800 mb-4">إضافة منتج جديد</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">صور المنتج</label>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 p-2 border border-dashed rounded-md min-h-[8rem]">
                {images.map((imgSrc, index) => (
                    <div key={index} className="relative aspect-square group">
                        <img src={imgSrc} alt={`Preview ${index}`} className="w-full h-full object-cover rounded-md" />
                        <button
                            type="button"
                            onClick={() => handleRemoveImage(index)}
                            className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                            aria-label={`Remove image ${index + 1}`}
                        >&times;</button>
                    </div>
                ))}
                <label htmlFor="image-upload" className="cursor-pointer aspect-square bg-gray-50 rounded-md flex flex-col items-center justify-center border-2 border-dashed border-gray-300 hover:border-green-500 hover:bg-gray-100 transition-colors text-gray-500">
                    <PlusIcon className="w-8 h-8"/>
                    <span className="text-xs mt-1">إضافة صورة</span>
                </label>
            </div>
            <input id="image-upload" type="file" accept="image/*" multiple className="hidden" onChange={handleImageChange} />
          </div>

          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">اسم المنتج</label>
            <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500" required />
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">التصنيف</label>
            <select id="category" value={category} onChange={e => setCategory(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-green-500" required>
              {categories.map(cat => <option key={cat.name} value={cat.name}>{cat.name}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">السعر (د.م)</label>
              <input type="number" id="price" value={price} onChange={e => setPrice(e.target.value)} step="0.01" min="0" className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500" required />
            </div>
            <div>
              <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-1">الوزن / الحجم</label>
              <input type="text" id="weight" value={weight} onChange={e => setWeight(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500" placeholder="مثال: 1 كغ" required />
            </div>
          </div>

          <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-md">
            <label htmlFor="onSale" className="font-medium text-gray-700">المنتج في عرض؟</label>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" id="onSale" checked={onSale} onChange={e => setOnSale(e.target.checked)} className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-2 peer-focus:ring-green-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
            </label>
            {onSale && (
              <div className="flex-1 transition-all duration-300">
                <label htmlFor="originalPrice" className="block text-sm font-medium text-gray-700 mb-1">السعر الأصلي (د.م)</label>
                <input type="number" id="originalPrice" value={originalPrice} onChange={e => setOriginalPrice(e.target.value)} step="0.01" min="0" className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500" placeholder="السعر قبل الخصم" required={onSale} />
              </div>
            )}
          </div>
          
          <button type="submit" className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-md hover:bg-green-700 transition-colors">إضافة المنتج</button>
        </form>
      </div>
    </div>
  );
};

export default ControlPanelPage;