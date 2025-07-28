import React, { useState, useEffect } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';

export const Terminal: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [typedText, setTypedText] = useState('');
  const fullText = 'Welcome to the Matrix, Developer...';

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (typedText.length < fullText.length) {
      const timeout = setTimeout(() => {
        setTypedText(fullText.slice(0, typedText.length + 1));
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [typedText, fullText]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-black/80 backdrop-blur-sm border border-green-500/30 rounded-lg p-6 font-mono text-green-400 shadow-2xl shadow-green-500/20">
      <div className="flex items-center gap-2 mb-4 text-green-300">
        <TerminalIcon size={20} />
        <span className="text-sm">root@matrix:~$</span>
      </div>
      
      <div className="space-y-2 text-sm">
        <div className="flex justify-between items-center">
          <span className="text-green-500">[SYSTEM]</span>
          <span className="text-green-300">{formatTime(currentTime)}</span>
        </div>
        
        <div className="text-green-400">
          <span className="text-green-500">[DATE]</span> {formatDate(currentTime)}
        </div>
        
        <div className="mt-4 border-t border-green-500/30 pt-4">
          <div className="text-green-300">
            {typedText}<span className="animate-pulse">_</span>
          </div>
        </div>
      </div>
    </div>
  );
};