import React from 'react';
import SubPageHeader from '../components/SubPageHeader';

interface ReturnPolicyPageProps {
  onBack: () => void;
}

const ReturnPolicyPage: React.FC<ReturnPolicyPageProps> = ({ onBack }) => {
  return (
    <div className="space-y-4">
      <SubPageHeader title="سياسة الإرجاع" onBack={onBack} />
      <div className="bg-white p-6 rounded-lg shadow-sm space-y-4 text-gray-700">
        <h2 className="text-xl font-bold text-gray-800 border-b pb-2">سياسة الإرجاع والاستبدال</h2>
        
        <PolicySection title="شروط الإرجاع">
          <p>يمكنك إرجاع المنتجات في غضون 7 أيام من تاريخ الاستلام بشرط أن تكون في حالتها الأصلية وغير مفتوحة. لا يمكن إرجاع المنتجات الطازجة والمبردة.</p>
        </PolicySection>

        <PolicySection title="كيفية الإرجاع">
          <p>لإرجاع منتج، يرجى التواصل مع خدمة العملاء عبر صفحة "اتصل بنا" مع ذكر رقم الطلب والمنتجات التي ترغب في إرجاعها. سيقوم فريقنا بترتيب عملية الاستلام.</p>
        </PolicySection>

        <PolicySection title="استرداد المبلغ">
          <p>بعد استلام وفحص المنتج المرتجع، سيتم إعادة المبلغ إلى حسابك في غضون 5-7 أيام عمل. سيتم خصم رسوم التوصيل الأصلية من المبلغ المسترد.</p>
        </PolicySection>
      </div>
    </div>
  );
};

interface PolicySectionProps {
    title: string;
    children: React.ReactNode;
}

const PolicySection: React.FC<PolicySectionProps> = ({ title, children }) => (
    <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-1">{title}</h3>
        <div className="text-sm">{children}</div>
    </div>
);


export default ReturnPolicyPage;
