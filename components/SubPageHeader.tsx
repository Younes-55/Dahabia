import React from 'react';
import { ArrowRightIcon } from './icons/ArrowRightIcon';

interface SubPageHeaderProps {
  title: string;
  onBack: () => void;
}

const SubPageHeader: React.FC<SubPageHeaderProps> = ({ title, onBack }) => {
  return (
    <div className="flex items-center gap-4 mb-4">
      <button 
        onClick={onBack} 
        className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm hover:bg-gray-100 transition-colors"
        aria-label="Go back"
      >
        <ArrowRightIcon className="w-6 h-6 text-gray-700" />
      </button>
      <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
    </div>
  );
};

export default SubPageHeader;