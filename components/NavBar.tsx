import React, { useContext } from 'react';
import type { NavItem } from '../types';
import { HomeIcon } from './icons/HomeIcon';
import { TagIcon } from './icons/TagIcon';
import { CartIcon } from './icons/CartIcon';
import { OrderIcon } from './icons/OrderIcon';
import { MoreIcon } from './icons/MoreIcon';
import { CartContext } from '../context/CartContext';

const navItems: NavItem[] = [
  { label: 'الرئيسية', icon: HomeIcon },
  { label: 'العروض', icon: TagIcon },
  { label: 'السلة', icon: CartIcon },
  { label: 'الطلبات', icon: OrderIcon },
  { label: 'المزيد', icon: MoreIcon },
];

interface NavBarProps {
    activeTab: string;
    setActiveTab: (label: string) => void;
}

const NavBar: React.FC<NavBarProps> = ({ activeTab, setActiveTab }) => {
  const { cartItems } = useContext(CartContext);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-2px_5px_rgba(0,0,0,0.05)] z-20">
      <div className="flex justify-around">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => setActiveTab(item.label)}
            className={`relative flex flex-col items-center justify-center w-full pt-3 pb-2 transition-colors duration-200 ease-in-out border-t-4 ${
              activeTab === item.label
                ? 'border-green-600 text-green-600'
                : 'border-transparent text-gray-500 hover:text-green-600'
            }`}
          >
            {item.label === 'السلة' && totalItems > 0 && (
              <div className="absolute top-1 right-[calc(50%-28px)] bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                {totalItems}
              </div>
            )}
            <item.icon className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default NavBar;
