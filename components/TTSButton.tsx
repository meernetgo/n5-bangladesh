
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';

interface TTSButtonProps {
  text: string;
  className?: string;
}

const TTSButton: React.FC<TTSButtonProps> = ({ text, className }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleSpeak = async () => {
    setIsPlaying(true);
    await geminiService.speak(text);
    setTimeout(() => setIsPlaying(false), 2000);
  };

  return (
    <button
      onClick={handleSpeak}
      disabled={isPlaying}
      className={`p-2 rounded-full hover:bg-red-50 transition-colors disabled:opacity-50 ${className}`}
      title="শুনুন"
    >
      {isPlaying ? (
        <svg className="w-5 h-5 animate-pulse text-red-500" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
        </svg>
      ) : (
        <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
        </svg>
      )}
    </button>
  );
};

export default TTSButton;
