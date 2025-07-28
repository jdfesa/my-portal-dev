import React from 'react';

export const GlitchBlock: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <div 
    className="animate-pulse bg-green-400 opacity-60"
    style={{ 
      width: size, 
      height: size/2,
      clipPath: 'polygon(0 0, 80% 0, 100% 100%, 20% 100%)'
    }}
  />
);

export const ErrorPixels: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <div className="flex gap-0.5">
    <div className="w-1 h-3 bg-green-400 animate-pulse" style={{ animationDelay: '0ms' }} />
    <div className="w-1 h-2 bg-green-500 animate-pulse" style={{ animationDelay: '100ms' }} />
    <div className="w-1 h-4 bg-green-300 animate-pulse" style={{ animationDelay: '200ms' }} />
    <div className="w-1 h-2 bg-green-400 animate-pulse" style={{ animationDelay: '300ms' }} />
  </div>
);

export const StaticNoise: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className="animate-pulse">
    <rect x="0" y="0" width="2" height="2" fill="#00FF41" opacity="0.8" />
    <rect x="3" y="1" width="1" height="1" fill="#00FF41" opacity="0.6" />
    <rect x="1" y="3" width="1" height="2" fill="#00FF41" opacity="0.9" />
    <rect x="5" y="0" width="2" height="1" fill="#00FF41" opacity="0.7" />
    <rect x="8" y="2" width="1" height="1" fill="#00FF41" opacity="0.5" />
    <rect x="10" y="0" width="1" height="3" fill="#00FF41" opacity="0.8" />
    <rect x="12" y="1" width="2" height="1" fill="#00FF41" opacity="0.6" />
    <rect x="14" y="3" width="1" height="1" fill="#00FF41" opacity="0.9" />
  </svg>
);

export const CorruptedData: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <div className="flex flex-col gap-0.5">
    <div className="flex gap-0.5">
      <div className="w-1 h-1 bg-green-400" />
      <div className="w-2 h-1 bg-green-500" />
      <div className="w-1 h-1 bg-green-300" />
    </div>
    <div className="flex gap-0.5">
      <div className="w-2 h-1 bg-green-500" />
      <div className="w-1 h-1 bg-green-400" />
    </div>
    <div className="flex gap-0.5">
      <div className="w-1 h-1 bg-green-300" />
      <div className="w-1 h-1 bg-green-500" />
      <div className="w-2 h-1 bg-green-400" />
    </div>
  </div>
);

export const MemoryLeak: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <div className="relative">
    <div className="w-3 h-3 border border-green-400 animate-pulse" />
    <div className="absolute top-0.5 left-0.5 w-2 h-2 bg-green-500 opacity-60 animate-ping" />
  </div>
);

export const SystemError: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className="animate-pulse">
    <path d="M8 2L2 14h12L8 2z" stroke="#00FF41" strokeWidth="1" fill="none" />
    <circle cx="8" cy="11" r="0.5" fill="#00FF41" />
    <line x1="8" y1="6" x2="8" y2="9" stroke="#00FF41" strokeWidth="1" />
  </svg>
);

export const NetworkGlitch: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <div className="flex items-center gap-0.5">
    <div className="w-1 h-1 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '0ms' }} />
    <div className="w-0.5 h-2 bg-green-500" />
    <div className="w-1 h-1 bg-green-300 rounded-full animate-pulse" style={{ animationDelay: '200ms' }} />
    <div className="w-0.5 h-1 bg-green-400" />
    <div className="w-1 h-1 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '400ms' }} />
  </div>
);