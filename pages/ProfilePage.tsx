import React, { useState, useEffect } from 'react';
import { UserCircleIcon } from '../components/icons/UserCircleIcon';
import { OrderIcon } from '../components/icons/OrderIcon';
import { MapPinIcon } from '../components/icons/MapPinIcon';
import { HeartIcon } from '../components/icons/HeartIcon';
import { ChevronLeftIcon } from '../components/icons/ChevronLeftIcon';
import { DocumentTextIcon } from '../components/icons/DocumentTextIcon';
import { TicketIcon } from '../components/icons/TicketIcon';
import { EyeIcon } from '../components/icons/EyeIcon';
import { ChatBubbleLeftRightIcon } from '../components/icons/ChatBubbleLeftRightIcon';
import { QuestionMarkCircleIcon } from '../components/icons/QuestionMarkCircleIcon';
import { PhoneArrowUpRightIcon } from '../components/icons/PhoneArrowUpRightIcon';
import { InformationCircleIcon } from '../components/icons/InformationCircleIcon';
import { ShareIcon } from '../components/icons/ShareIcon';
import { StarIcon } from '../components/icons/StarIcon';
import { CogIcon } from '../components/icons/CogIcon';
import type { Page } from '../types';
import { ProfileInfoSkeleton } from '../components/skeletons';

interface ProfilePageProps {
  onNavigate: (page: Page) => void;
  onOpenChat: () => void;
  currentPage: Page;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ onNavigate, onOpenChat, currentPage }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'DAHABIA MARKET',
          text: 'اكتشف أفضل العروض على دهبية ماركت!',
          url: window.location.href,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      alert('المشاركة غير مدعومة على هذا المتصفح.');
    }
  };
  
  const notImplemented = (feature: string) => alert(`صفحة ${feature} قيد التطوير.`);

  return (
    <div className="space-y-6">
      {isLoading ? (
        <ProfileInfoSkeleton />
      ) : (
        <div className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-sm">
          <UserCircleIcon className="w-16 h-16 text-gray-400 flex-shrink-0" />
          <div>
            <h1 className="text-xl font-bold text-gray-800">أحمد العلمي</h1>
            <p className="text-gray-500 text-sm">ahmed.alami@email.com</p>
          </div>
        </div>
      )}

      <ProfileSection title="حسابي">
        <ProfileLink icon={DocumentTextIcon} label="معلوماتي" onClick={() => notImplemented('معلوماتي')} />
        <ProfileLink icon={MapPinIcon} label="العناوين" onClick={() => onNavigate('addresses')} isActive={currentPage === 'addresses'} />
        <ProfileLink icon={TicketIcon} label="كوبوناتي" onClick={() => notImplemented('كوبوناتي')} />
      </ProfileSection>

      <ProfileSection title="المشتريات">
        <ProfileLink icon={OrderIcon} label="طلباتي" onClick={() => onNavigate('orders')} isActive={currentPage === 'orders'}/>
        <ProfileLink icon={HeartIcon} label="قائمة الرغبات" onClick={() => onNavigate('wishlist')} isActive={currentPage === 'wishlist'} />
        <ProfileLink icon={EyeIcon} label="اطلعت عليها مؤخرا" onClick={() => notImplemented('اطلعت عليها مؤخرا')} />
      </ProfileSection>
      
      <ProfileSection title="إدارة المتجر">
        <ProfileLink icon={CogIcon} label="لوحة التحكم" onClick={() => onNavigate('control_panel')} isActive={currentPage === 'control_panel'} />
      </ProfileSection>

      <ProfileSection title="الدعم">
        <ProfileLink icon={ChatBubbleLeftRightIcon} label="المحادثة المباشرة" onClick={onOpenChat} />
        <ProfileLink icon={QuestionMarkCircleIcon} label="الأسئلة الشائعة" onClick={() => notImplemented('الأسئلة الشائعة')} />
        <ProfileLink icon={PhoneArrowUpRightIcon} label="اتصل بنا" onClick={() => notImplemented('اتصل بنا')} />
      </ProfileSection>

      <ProfileSection title="عام">
        <ProfileLink icon={InformationCircleIcon} label="عن داهبية" onClick={() => onNavigate('about')} isActive={currentPage === 'about'}/>
        <ProfileLink icon={ShareIcon} label="شارك التطبيق" onClick={handleShare} />
        <ProfileLink icon={StarIcon} label="قيم التطبيق" onClick={() => alert('شكراً لك على تقييمك!')} />
        <ProfileLink icon={DocumentTextIcon} label="سياسة الإرجاع" onClick={() => onNavigate('return_policy')} isActive={currentPage === 'return_policy'} />
      </ProfileSection>

      <div className="mt-4">
        <button className="w-full text-left text-red-600 bg-white p-4 rounded-lg shadow-sm font-medium hover:bg-red-50 transition-colors">
          تسجيل الخروج
        </button>
      </div>
    </div>
  );
};

interface ProfileSectionProps {
  title: string;
  children: React.ReactNode;
}

const ProfileSection: React.FC<ProfileSectionProps> = ({ title, children }) => (
  <div>
    <h2 className="text-sm font-bold text-gray-500 px-4 mb-2">{title}</h2>
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <ul className="divide-y divide-gray-100">
        {children}
      </ul>
    </div>
  </div>
);

interface ProfileLinkProps {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  label: string;
  onClick: () => void;
  isActive?: boolean;
}

const ProfileLink: React.FC<ProfileLinkProps> = ({ icon: Icon, label, onClick, isActive }) => (
    <li 
      onClick={onClick} 
      className={`p-4 flex justify-between items-center cursor-pointer transition-colors 
        ${isActive 
          ? 'bg-green-100' 
          : 'hover:bg-gray-50 active:bg-gray-100'
        }`
      }
    >
      <div className="flex items-center gap-4">
        <Icon className={`w-6 h-6 transition-colors ${isActive ? 'text-green-800' : 'text-gray-500'}`} />
        <span className={`transition-colors ${isActive ? 'text-green-800 font-bold' : 'text-gray-800 font-medium'}`}>{label}</span>
      </div>
      <ChevronLeftIcon className="w-5 h-5 text-gray-400" />
    </li>
  );

export default ProfilePage;
