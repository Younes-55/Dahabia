import React, { useState, useEffect, useRef } from 'react';
import { XIcon } from './icons/XIcon';
import { SendIcon } from './icons/SendIcon';
import type { ChatMessage } from '../types';

interface AIAssistantChatProps {
  isOpen: boolean;
  onClose: () => void;
}

const getAIResponse = (message: string): string => {
    const lowerCaseMessage = message.toLowerCase();
    if (lowerCaseMessage.includes('مرحبا') || lowerCaseMessage.includes('hello')) {
      return 'مرحباً بك في دهبية ماركت! كيف يمكنني مساعدتك اليوم؟';
    }
    if (lowerCaseMessage.includes('مشروب') || lowerCaseMessage.includes('مشروبات')) {
      return 'يمكنك العثور على جميع المشروبات في قسم "التصنيفات" في الصفحة الرئيسية. هل تبحث عن نوع معين؟';
    }
    if (lowerCaseMessage.includes('عرض') || lowerCaseMessage.includes('عروض')) {
      return 'للاطلاع على أحدث العروض، يمكنك الضغط على زر "العروض" في الشريط العلوي لتصفية المنتجات المخفضة.';
    }
    if (lowerCaseMessage.includes('شاي') || lowerCaseMessage.includes('سكر') || lowerCaseMessage.includes('زيت')) {
        return `بالتأكيد! يمكنك استخدام شريط البحث في الأعلى للبحث عن "${message}" ومشاهدة كل الخيارات المتاحة.`;
    }
    return 'عذراً، لم أفهم سؤالك. يمكنك أن تسألني عن أماكن المنتجات أو العروض الحالية.';
  };

const AIAssistantChat: React.FC<AIAssistantChatProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        { sender: 'ai', text: 'مرحباً! أنا مساعدك الذكي في دهبية ماركت. اسألني عن المنتجات أو العروض.' }
      ]);
    }
  }, [isOpen, messages.length]);
  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (inputValue.trim() === '') return;

    const userMessage: ChatMessage = { sender: 'user', text: inputValue };
    setMessages(prev => [...prev, userMessage]);

    setTimeout(() => {
      const aiResponseText = getAIResponse(inputValue);
      const aiMessage: ChatMessage = { sender: 'ai', text: aiResponseText };
      setMessages(prev => [...prev, aiMessage]);
    }, 500);

    setInputValue('');
  };

  return (
    <div className={`fixed inset-0 z-40 flex items-end justify-center p-0 md:p-4 transition-opacity duration-300 ${isOpen ? 'bg-black bg-opacity-25 opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div 
        className={`bg-white rounded-t-lg shadow-xl w-full max-w-md h-[80vh] md:h-[70vh] flex flex-col transition-transform duration-300 ease-in-out ${isOpen ? 'transform translate-y-0' : 'transform translate-y-full'}`} 
        dir="rtl"
      >
        <header className="p-4 border-b flex justify-between items-center bg-green-700 text-white rounded-t-lg">
          <h3 className="text-lg font-bold">المساعد الذكي</h3>
          <button onClick={onClose} className="text-green-200 hover:text-white">
            <XIcon className="w-6 h-6" />
          </button>
        </header>
        <main className="flex-grow p-4 overflow-y-auto bg-gray-50">
            <div className="flex flex-col space-y-4">
            {messages.map((msg, index) => (
                <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs md:max-w-md p-3 rounded-2xl ${msg.sender === 'user' 
                        ? 'bg-green-600 text-white rounded-br-none' 
                        : 'bg-gray-200 text-gray-800 rounded-bl-none'}`}>
                        <p className="text-sm">{msg.text}</p>
                    </div>
                </div>
            ))}
             <div ref={messagesEndRef} />
            </div>
        </main>
        <footer className="p-3 border-t bg-white">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="اكتب رسالتك هنا..."
              className="w-full bg-gray-100 border-transparent rounded-full py-2 px-4 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              onClick={handleSendMessage}
              className="bg-green-600 text-white rounded-full w-10 h-10 flex-shrink-0 flex items-center justify-center hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <SendIcon className="w-5 h-5" />
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AIAssistantChat;
