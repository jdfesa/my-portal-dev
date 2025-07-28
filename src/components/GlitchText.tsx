import React, { useState, useEffect } from 'react';

interface GlitchTextProps {
  words: string[];
  className?: string;
}

export const GlitchText: React.FC<GlitchTextProps> = ({ words, className = '' }) => {
  const [currentWord, setCurrentWord] = useState(words[0]);
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsGlitching(true);
      
      setTimeout(() => {
        setCurrentWord(words[Math.floor(Math.random() * words.length)]);
        setIsGlitching(false);
      }, 400);
    }, 12000 + Math.random() * 8000); // Random interval between 12-20 seconds

    return () => clearInterval(interval);
  }, [words]);

  return (
    <span 
      className={`font-mono text-xs transition-all duration-200 ${
        isGlitching 
          ? 'animate-pulse text-red-400 blur-[0.5px]' 
          : 'text-green-400'
      } ${className}`}
      style={{
        textShadow: isGlitching ? '1px 0 0 #ff0000, -1px 0 0 #00ffff' : 'none'
      }}
    >
      {currentWord}
    </span>
  );
};

export const StaticGlitch: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(prev => !prev);
    }, 4000 + Math.random() * 1000);

    return () => clearInterval(interval);
  }, []);

  if (!visible) return <span className="w-12 inline-block"></span>;

  return (
    <span className="font-mono text-xs text-green-500 animate-pulse">
      {'█'.repeat(Math.floor(Math.random() * 3) + 1)}
    </span>
  );
};

export const ErrorCode: React.FC = () => {
  const codes = ['0x001', '0xFF4', '0x7E2', '0xDEAD', '0xBEEF', '0x404'];
  const [currentCode, setCurrentCode] = useState(codes[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCode(codes[Math.floor(Math.random() * codes.length)]);
    }, 4000 + Math.random() * 1000);

    return () => clearInterval(interval);
  }, [codes]);

  return (
    <span className="font-mono text-xs text-red-400 opacity-80">
      ERR:{currentCode}
    </span>
  );
};

export const SystemStatus: React.FC = () => {
  const statuses = ['ONLINE', 'UNSTABLE', 'CRITICAL', 'RECOVERING', 'SECURE'];
  const [currentStatus, setCurrentStatus] = useState(statuses[0]);
  const [color, setColor] = useState('text-green-400');

  useEffect(() => {
    const interval = setInterval(() => {
      const newStatus = statuses[Math.floor(Math.random() * statuses.length)];
      setCurrentStatus(newStatus);
      
      // Set color based on status
      switch(newStatus) {
        case 'CRITICAL':
        case 'UNSTABLE':
          setColor('text-red-400');
          break;
        case 'RECOVERING':
          setColor('text-yellow-400');
          break;
        default:
          setColor('text-green-400');
      }
    }, 12000 + Math.random() * 8000);

    return () => clearInterval(interval);
  }, [statuses]);

  return (
    <span className={`font-mono text-xs ${color} transition-colors duration-300`}>
      [{currentStatus}]
    </span>
  );
};