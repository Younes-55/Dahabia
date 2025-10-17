import React from 'react';

interface HeroBannerProps {
  onSignUpClick: () => void;
}

const HeroBanner: React.FC<HeroBannerProps> = ({ onSignUpClick }) => {
  return (
    <div className="bg-gradient-to-br from-yellow-400 to-orange-500 text-white rounded-lg p-6 flex flex-col items-center text-center shadow-lg -mt-4">
      <h2 className="text-3xl font-bold" style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.2)' }}>أحسن ثمن ما يخطاكش!</h2>
      <p className="mt-2 mb-4 opacity-90">
        توصيل سريع ومجاني لجميع طلباتك في أقل من ساعة.
      </p>
      <button 
        onClick={onSignUpClick}
        className="bg-white text-orange-600 font-bold py-2 px-8 rounded-full hover:bg-opacity-90 transform hover:scale-105 transition-all duration-200 shadow-md"
      >
        فتح حساب
      </button>
    </div>
  );
};

export default HeroBanner;
