import React from 'react';
import SubPageHeader from '../components/SubPageHeader';
import { BasketIcon } from '../components/icons/BasketIcon';

interface AboutPageProps {
  onBack: () => void;
}

const AboutPage: React.FC<AboutPageProps> = ({ onBack }) => {
  return (
    <div className="space-y-4">
      <SubPageHeader title="عن داهبية ماركت" onBack={onBack} />
      <div className="bg-white p-6 rounded-lg shadow-sm space-y-4 text-gray-700">
        <div className="flex justify-center">
            <div className="bg-green-700 p-3 rounded-full">
                <BasketIcon className="w-10 h-10 text-white" />
            </div>
        </div>
        <h2 className="text-2xl font-bold text-center text-gray-800">DAHABIA MARKET</h2>
        <p className="text-center text-gray-500">الإصدار 1.0.0</p>
        <p>
            مرحباً بك في دهبية ماركت، وجهتك الأولى لتسوق البقالة عبر الإنترنت في المغرب. نحن ملتزمون بتوفير أفضل المنتجات الطازجة والعروض الحصرية، مع خدمة توصيل سريعة وموثوقة تصل إلى باب منزلك.
        </p>
        <p>
            مهمتنا هي تبسيط حياتك اليومية من خلال تقديم تجربة تسوق سهلة وممتعة. شكراً لثقتكم في دهبية ماركت!
        </p>
      </div>
    </div>
  );
};

export default AboutPage;
