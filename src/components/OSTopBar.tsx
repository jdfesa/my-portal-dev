import React from 'react';
import { GlitchText, StaticGlitch, ErrorCode, SystemStatus } from './GlitchText';
import {
  GlitchBlock,
  ErrorPixels,
  StaticNoise,
  CorruptedData,
  MemoryLeak,
  SystemError,
  NetworkGlitch
} from './GlitchElements';
import {
  WifiIcon,
  BatteryIcon,
  BluetoothIcon,
  VolumeIcon,
  NotificationIcon,
  ControlCenterIcon
} from './SystemIcons';

interface GlitchItem {
  name: string;
  icon: React.ReactNode;
  color: string;
}

export const OSTopBar: React.FC = () => {
  const glitchItems: GlitchItem[] = [
    {
      name: 'Memory Leak',
      icon: <MemoryLeak size={16} />,
      color: 'hover:bg-red-500/20'
    },
    {
      name: 'System Error',
      icon: <SystemError size={16} />,
      color: 'hover:bg-yellow-500/20'
    },
    {
      name: 'Static Noise',
      icon: <StaticNoise size={16} />,
      color: 'hover:bg-green-600/20'
    },
    {
      name: 'Network Glitch',
      icon: <NetworkGlitch size={16} />,
      color: 'hover:bg-cyan-500/20',
    },
    {
      name: 'Corrupted Data',
      icon: <CorruptedData size={16} />,
      color: 'hover:bg-purple-500/20'
    },
    {
      name: 'Error Pixels',
      icon: <ErrorPixels size={16} />,
      color: 'hover:bg-orange-500/20'
    },
    {
      name: 'Glitch Block',
      icon: <GlitchBlock size={16} />,
      color: 'hover:bg-pink-500/20'
    }
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-30 bg-black/90 backdrop-blur-md border-b border-green-500/30">
      <div className="flex items-center justify-between px-4 py-1.5">
        {/* Left side - Glitch Elements */}
        <div className="flex items-center gap-1">
          {glitchItems.map((item, index) => (
            <div
              key={index}
              className={`group relative cursor-pointer px-2 py-1 rounded transition-all duration-200 ${item.color} hover:border hover:border-green-500/40`}
              title={item.name}
            >
              <div className="filter drop-shadow-sm">
                {item.icon}
              </div>
              
              {/* Tooltip */}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
                <div className="bg-black/90 backdrop-blur-sm border border-green-500/40 rounded px-2 py-1 text-green-300 text-xs font-mono whitespace-nowrap">
                  {item.name}
                </div>
                <div className="w-2 h-2 bg-black/90 border-l border-t border-green-500/40 transform rotate-45 mx-auto -mt-1"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Center - System Info */}
        <div className="flex items-center gap-3 text-green-400 font-mono text-xs">
          <GlitchText words={['root@matrix', 'unknown@host', 'admin@void', 'user@null']} />
          <span className="text-green-500">:</span>
          <StaticGlitch />
          <ErrorCode />
          <SystemStatus />
        </div>

        {/* Right side - System icons */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <div className="p-1 hover:bg-green-500/20 rounded transition-colors cursor-pointer text-green-400" title="WiFi">
              <WifiIcon size={16} />
            </div>
            <div className="p-1 hover:bg-green-500/20 rounded transition-colors cursor-pointer text-green-400" title="Bluetooth">
              <BluetoothIcon size={16} />
            </div>
            <div className="p-1 hover:bg-green-500/20 rounded transition-colors cursor-pointer text-green-400" title="Volume">
              <VolumeIcon size={16} />
            </div>
            <div className="p-1 hover:bg-green-500/20 rounded transition-colors cursor-pointer text-green-400" title="Battery">
              <BatteryIcon size={16} />
            </div>
            <div className="p-1 hover:bg-green-500/20 rounded transition-colors cursor-pointer text-green-400" title="Notifications">
              <NotificationIcon size={16} />
            </div>
            <div className="p-1 hover:bg-green-500/20 rounded transition-colors cursor-pointer text-green-400" title="Control Center">
              <ControlCenterIcon size={16} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};