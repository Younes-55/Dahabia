import React, { useState, useEffect } from 'react';
import SubPageHeader from '../components/SubPageHeader';
import { addresses as initialAddresses } from '../data/addresses';
import type { Address } from '../types';
import { MapPinIcon } from '../components/icons/MapPinIcon';
import { HomeModernIcon } from '../components/icons/HomeModernIcon';
import { BuildingOfficeIcon } from '../components/icons/BuildingOfficeIcon';
import { PencilIcon } from '../components/icons/PencilIcon';
import { TrashIcon } from '../components/icons/TrashIcon';
import { PlusIcon } from '../components/icons/PlusIcon';
import AddressModal from '../components/AddressModal';
import ConfirmationModal from '../components/ConfirmationModal';
import { AddressCardSkeleton } from '../components/skeletons';

interface AddressPageProps {
  onBack: () => void;
}

const AddressPage: React.FC<AddressPageProps> = ({ onBack }) => {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [addressToEdit, setAddressToEdit] = useState<Address | null>(null);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [addressToDelete, setAddressToDelete] = useState<number | null>(null);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setAddresses(initialAddresses);
      setIsLoading(false);
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  const handleSaveAddress = (newAddressData: Omit<Address, 'id'>) => {
    if (addressToEdit) {
        setAddresses(prev => prev.map(addr => addr.id === addressToEdit.id ? { ...addr, ...newAddressData } : addr));
    } else {
        const newAddress: Address = {
            id: Date.now(), // simple id generation
            ...newAddressData
        };
        setAddresses(prev => [...prev, newAddress]);
    }
    setAddressToEdit(null);
  };

  const handleEdit = (address: Address) => {
    setAddressToEdit(address);
    setIsModalOpen(true);
  };
  
  const handleOpenDeleteConfirm = (addressId: number) => {
    setAddressToDelete(addressId);
    setIsConfirmModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (addressToDelete !== null) {
      setAddresses(prev => prev.filter(addr => addr.id !== addressToDelete));
    }
    setIsConfirmModalOpen(false);
    setAddressToDelete(null);
  };
  
  const handleAddNew = () => {
    setAddressToEdit(null);
    setIsModalOpen(true);
  };


  return (
    <div className="space-y-4">
      <SubPageHeader title="عناويني" onBack={onBack} />

      {isLoading ? (
        <div className="space-y-4">
          <AddressCardSkeleton />
          <AddressCardSkeleton />
        </div>
      ) : addresses.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center h-full pt-16">
          <MapPinIcon className="w-24 h-24 text-gray-300 mb-4" />
          <h2 className="text-2xl font-bold text-gray-700 mb-2">لا توجد عناوين محفوظة</h2>
          <p className="text-gray-500">أضف عنواناً جديداً لتسهيل عملية التوصيل.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {addresses.map(address => (
            <div key={address.id} className={`bg-white p-4 rounded-lg shadow-sm border-2 ${address.isDefault ? 'border-green-500' : 'border-transparent'}`}>
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="bg-gray-100 p-3 rounded-full">
                    {address.type === 'home' ? <HomeModernIcon className="w-6 h-6 text-gray-600" /> : <BuildingOfficeIcon className="w-6 h-6 text-gray-600" />}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 flex items-center gap-2">
                      {address.type === 'home' ? 'المنزل' : 'العمل'}
                      {address.isDefault && <span className="text-xs bg-green-100 text-green-700 font-medium px-2 py-0.5 rounded-full">الإفتراضي</span>}
                    </h3>
                    <p className="text-sm text-gray-600">{address.street}, {address.city}</p>
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                    <button onClick={() => handleEdit(address)} className="p-2 text-gray-400 hover:text-blue-600"><PencilIcon className="w-5 h-5"/></button>
                    <button onClick={() => handleOpenDeleteConfirm(address.id)} className="p-2 text-gray-400 hover:text-red-600"><TrashIcon className="w-5 h-5"/></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <div className="mt-6">
         <button onClick={handleAddNew} className="w-full bg-green-100 text-green-700 font-bold py-3 rounded-lg hover:bg-green-200 transition-colors flex items-center justify-center gap-2">
            <PlusIcon className="w-5 h-5"/>
            <span>إضافة عنوان جديد</span>
        </button>
      </div>

      <AddressModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveAddress}
        addressToEdit={addressToEdit}
      />

      <ConfirmationModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title="تأكيد الحذف"
        message="هل أنت متأكد من حذف هذا العنوان؟ لا يمكن التراجع عن هذا الإجراء."
      />
    </div>
  );
};

export default AddressPage;
