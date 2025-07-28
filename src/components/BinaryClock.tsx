import React, { useState, useEffect } from 'react';

export const BinaryClock: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const toBinary = (num: number, digits: number = 4): string => {
    return num.toString(2).padStart(digits, '0');
  };

  const formatTime = () => {
    let hours = time.getHours();
    const minutes = time.getMinutes();
    const seconds = time.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    
    // Convert to 12-hour format
    hours = hours % 12;
    if (hours === 0) hours = 12;

    return {
      hours: toBinary(hours, 4),
      minutes: toBinary(minutes, 6),
      seconds: toBinary(seconds, 6),
      ampm
    };
  };

  const { hours, minutes, seconds, ampm } = formatTime();

  const renderBinaryDigit = (bit: string, index: number) => (
    <span
      key={index}
      className={`inline-block w-3 h-3 mx-1 rounded transition-all duration-300 ${
        bit === '1' 
          ? 'bg-green-300 shadow-md shadow-green-300/60 border border-green-200/50' 
          : 'bg-green-900/40 border border-green-700/40'
      }`}
    />
  );

  return (
    <div className="flex items-center gap-4 font-mono text-base">
      <span className="text-green-300 text-base font-bold">// BINARY_TIME:</span>
      
      <div className="flex items-center gap-3">
        {/* Hours */}
        <div className="flex flex-col items-center gap-2">
          <div className="text-green-300 text-sm font-bold">H</div>
          <div className="flex">
            {hours.split('').map(renderBinaryDigit)}
          </div>
        </div>

        <span className="text-green-300 animate-pulse text-lg font-bold">:</span>

        {/* Minutes */}
        <div className="flex flex-col items-center gap-2">
          <div className="text-green-300 text-sm font-bold">M</div>
          <div className="flex">
            {minutes.split('').map(renderBinaryDigit)}
          </div>
        </div>

        <span className="text-green-300 animate-pulse text-lg font-bold">:</span>

        {/* Seconds */}
        <div className="flex flex-col items-center gap-2">
          <div className="text-green-300 text-sm font-bold">S</div>
          <div className="flex">
            {seconds.split('').map(renderBinaryDigit)}
          </div>
        </div>

        {/* AM/PM */}
        <div className="ml-3 text-green-300 text-base font-bold">
          {ampm}
        </div>
      </div>
    </div>
  );
};