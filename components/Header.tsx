import React from 'react';
import { BasketIcon } from './icons/BasketIcon';
import { SearchIcon } from './icons/SearchIcon';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  showOnSaleOnly: boolean;
  onSaleToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ searchQuery, onSearchChange, showOnSaleOnly, onSaleToggle }) => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-green-700 text-white shadow-md z-20">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-3">
            <div className="flex items-center gap-3">
              <div className="bg-white p-1 rounded-full">
                <BasketIcon className="w-7 h-7 text-green-700" />
              </div>
              <h1 className="text-2xl font-bold tracking-wider">DAHABIA MARKET</h1>
            </div>
        </div>
        <div className="pb-3 px-1 flex items-center gap-2">
          <div className="relative flex-grow">
            <input
              type="search"
              placeholder="ابحث عن المنتجات..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-green-600 text-white placeholder-green-200 rounded-full py-2 pr-10 pl-4 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <SearchIcon className="w-5 h-5 text-green-200" />
            </div>
          </div>
          <button
            onClick={onSaleToggle}
            className={`flex-shrink-0 px-4 py-2 text-sm font-semibold rounded-full transition-colors ${
              showOnSaleOnly 
                ? 'bg-white text-green-700' 
                : 'bg-green-600 text-green-200 ring-1 ring-green-500 hover:bg-green-500 hover:text-white'
            }`}
          >
            العروض
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
