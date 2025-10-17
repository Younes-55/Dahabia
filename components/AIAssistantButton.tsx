import React from 'react';
import { ChatIcon } from './icons/ChatIcon';

interface AIAssistantButtonProps {
  onClick: () => void;
}

const AIAssistantButton: React.FC<AIAssistantButtonProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-24 right-4 bg-green-600 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center z-30 hover:bg-green-700 transition-transform transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50"
      aria-label="Open AI Assistant"
    >
      <ChatIcon className="w-8 h-8" />
    </button>
  );
};

export default AIAssistantButton;
