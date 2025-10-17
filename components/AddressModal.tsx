import React, { useState, useEffect } from 'react';
import type { Address } from '../types';
import { XIcon } from './icons/XIcon';
import { HomeModernIcon } from './icons/HomeModernIcon';
import { BuildingOfficeIcon } from './icons/BuildingOfficeIcon';
import MapPlaceholder from './MapPlaceholder';

interface AddressModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (address: Omit<Address, 'id'>) => void;
  addressToEdit?: Address | null;
}

const AddressModal: React.FC<AddressModalProps> = ({ isOpen, onClose, onSave, addressToEdit }) => {
  const [type, setType] = useState<'home' | 'work'>('home');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [isDefault, setIsDefault] = useState(false);

  useEffect(() => {
    if (addressToEdit) {
      setType(addressToEdit.type);
      setStreet(addressToEdit.street);
      setCity(addressToEdit.city);
      setIsDefault(addressToEdit.isDefault);
    } else {
      // Reset form
      setType('home');
      setStreet('');
      setCity('');
      setIsDefault(false);
    }
  }, [addressToEdit, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ type, street, city, isDefault });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${isOpen ? 'bg-black bg-opacity-50 opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className={`bg-white rounded-lg shadow-xl w-full max-w-sm transition-all duration-300 ${isOpen ? 'transform scale-100 opacity-100' : 'transform scale-95 opacity-0'}`} dir="rtl">
        <header className="p-4 border-b flex justify-between items-center">
          <h3 className="text-lg font-bold text-gray-800">{addressToEdit ? 'تعديل العنوان' : 'إضافة عنوان جديد'}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><XIcon className="w-6 h-6" /></button>
        </header>
        <main className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">نوع العنوان</label>
              <div className="flex gap-2">
                <button type="button" onClick={() => setType('home')} className={`flex-1 p-3 border rounded-lg flex items-center justify-center gap-2 transition-colors ${type === 'home' ? 'bg-green-50 border-green-500 text-green-700' : 'bg-gray-50 border-gray-200 text-gray-600'}`}>
                  <HomeModernIcon className="w-5 h-5" />
                  <span>المنزل</span>
                </button>
                <button type="button" onClick={() => setType('work')} className={`flex-1 p-3 border rounded-lg flex items-center justify-center gap-2 transition-colors ${type === 'work' ? 'bg-green-50 border-green-500 text-green-700' : 'bg-gray-50 border-gray-200 text-gray-600'}`}>
                  <BuildingOfficeIcon className="w-5 h-5" />
                  <span>العمل</span>
                </button>
              </div>
            </div>

            <MapPlaceholder />

            <div>
              <label htmlFor="street" className="block text-sm font-medium text-gray-700 mb-1">الشارع</label>
              <input type="text" id="street" value={street} onChange={e => setStreet(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500" required />
            </div>
            <div>
              <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">المدينة</label>
              <input type="text" id="city" value={city} onChange={e => setCity(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500" required />
            </div>
            <div className="flex items-center">
              <input type="checkbox" id="isDefault" checked={isDefault} onChange={e => setIsDefault(e.target.checked)} className="h-4 w-4 text-green-600 border-gray-300 rounded focus:ring-green-500" />
              <label htmlFor="isDefault" className="mr-2 block text-sm text-gray-900">جعله العنوان الإفتراضي</label>
            </div>
            <button type="submit" className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded-md hover:bg-green-700 transition-colors">
              {addressToEdit ? 'حفظ التغييرات' : 'حفظ العنوان'}
            </button>
          </form>
        </main>
      </div>
    </div>
  );
};

export default AddressModal;
