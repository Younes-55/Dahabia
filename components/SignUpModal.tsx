import React, { useState, useEffect } from 'react';
import type { SignUpStep } from '../types';
import { PhoneIcon } from './icons/PhoneIcon';
import { XIcon } from './icons/XIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';

interface SignUpModalProps {
  step: SignUpStep;
  phoneNumber: string;
  onClose: () => void;
  onPhoneSubmit: (phone: string) => void;
  onOtpSubmit: (otp: string) => void;
}

const SignUpModal: React.FC<SignUpModalProps> = ({ step, phoneNumber, onClose, onPhoneSubmit, onOtpSubmit }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [termsAgreed, setTermsAgreed] = useState(false);
  const isOpen = step !== 'closed';

  useEffect(() => {
    if (step === 'form') {
      setFirstName('');
      setLastName('');
      setPhoneInput('');
      setOtpInput('');
      setTermsAgreed(false);
    }
  }, [step]);

  const handlePhoneFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!termsAgreed) {
      alert("الرجاء الموافقة على الشروط والأحكام.");
      return;
    }
    onPhoneSubmit(phoneInput);
  };

  const handleOtpFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOtpSubmit(otpInput);
  };

  const renderContent = () => {
    switch (step) {
      case 'form':
        return (
          <>
            <div className="p-4 border-b flex justify-between items-center">
              <h3 className="text-lg font-bold text-gray-800">إنشاء حساب جديد</h3>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><XIcon className="w-6 h-6" /></button>
            </div>
            <div className="p-6">
              <form onSubmit={handlePhoneFormSubmit}>
                <div className="flex gap-4 mb-4">
                  <div className="flex-1">
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">الإسم</label>
                    <input type="text" id="firstName" value={firstName} onChange={e => setFirstName(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500" placeholder="أحمد" required />
                  </div>
                  <div className="flex-1">
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">النسب</label>
                    <input type="text" id="lastName" value={lastName} onChange={e => setLastName(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500" placeholder="العلمي" required />
                  </div>
                </div>
                <div className="mb-4">
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">رقم الهاتف</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none"><PhoneIcon className="w-5 h-5 text-gray-400" /></span>
                    <input type="tel" id="phone" value={phoneInput} onChange={e => setPhoneInput(e.target.value)} className="w-full pr-10 pl-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500 text-right" placeholder="XX XX XX XX 06" required />
                  </div>
                </div>
                <div className="mb-6 flex items-center">
                  <input type="checkbox" id="terms" checked={termsAgreed} onChange={e => setTermsAgreed(e.target.checked)} className="h-4 w-4 text-green-600 border-gray-300 rounded focus:ring-green-500" />
                  <label htmlFor="terms" className="mr-2 block text-sm text-gray-900">أوافق على <a href="#" className="font-medium text-green-600 hover:underline">الشروط والأحكام</a></label>
                </div>
                <button type="submit" className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded-md hover:bg-green-700 transition-colors">تسجيل</button>
                <p className="text-sm text-center text-gray-500 mt-4">عندي حساب؟ <a href="#" className="font-medium text-green-600 hover:underline">تسجيل الدخول</a></p>
              </form>
            </div>
          </>
        );
      case 'otp':
        return (
          <>
            <div className="p-4 border-b flex justify-between items-center">
              <h3 className="text-lg font-bold text-gray-800">التحقق من رقم الهاتف</h3>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><XIcon className="w-6 h-6" /></button>
            </div>
            <div className="p-6 text-center">
              <p className="text-gray-600 mb-2">أدخل الرمز المكون من 6 أرقام الذي تم إرساله إلى</p>
              <p className="font-bold text-lg text-gray-800 mb-4" dir="ltr">{phoneNumber}</p>
              <form onSubmit={handleOtpFormSubmit}>
                <input type="text" value={otpInput} onChange={(e) => setOtpInput(e.target.value)} maxLength={6} className="w-full p-3 text-2xl tracking-[0.5em] text-center border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500" placeholder="------" required />
                <button type="submit" className="w-full mt-4 bg-green-600 text-white font-bold py-2 px-4 rounded-md hover:bg-green-700 transition-colors">تحقق</button>
              </form>
              <p className="text-sm text-gray-500 mt-4">لم تستلم الرمز؟ <button onClick={() => onPhoneSubmit(phoneNumber)} className="font-medium text-green-600 hover:underline">إعادة الإرسال</button></p>
            </div>
          </>
        );
      case 'success':
        return (
          <div className="p-8 flex flex-col items-center justify-center text-center">
            <CheckCircleIcon className="w-20 h-20 text-green-500 mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">تم إنشاء الحساب بنجاح!</h2>
            <p className="text-gray-600 mb-6">مرحباً بك في دهبية ماركت. نتمنى لك تجربة تسوق ممتعة.</p>
            <button onClick={onClose} className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded-md hover:bg-green-700 transition-colors">ابدأ التسوق</button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${isOpen ? 'bg-black bg-opacity-50 opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className={`bg-white rounded-lg shadow-xl w-full max-w-sm transition-all duration-300 ${isOpen ? 'transform scale-100 opacity-100' : 'transform scale-95 opacity-0'}`} dir="rtl">
        {renderContent()}
      </div>
    </div>
  );
};

export default SignUpModal;