import React from 'react';
import { ArrowUpIcon } from './icons/ArrowUpIcon';

interface BackToTopButtonProps {
  isVisible: boolean;
}

const BackToTopButton: React.FC<BackToTopButtonProps> = ({ isVisible }) => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-44 right-4 bg-green-600 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center z-30 transition-all duration-300 ease-in-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      } hover:bg-green-700 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50`}
      aria-label="Back to top"
      tabIndex={isVisible ? 0 : -1}
    >
      <ArrowUpIcon className="w-7 h-7" />
    </button>
  );
};

export default BackToTopButton;
