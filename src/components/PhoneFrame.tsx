import React from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';

interface PhoneFrameProps {
  children: React.ReactNode;
  darkStatusBar?: boolean;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  children,
  darkStatusBar = false,
}) => {
  return (
    <div className="app-shell-min-h w-full sm:flex sm:items-center sm:justify-center sm:bg-[radial-gradient(circle_at_top,#2a081d_0%,#111114_55%,#09090b_100%)] sm:p-6">
      <div className="relative w-full app-shell-h sm:w-[390px] sm:h-[844px] sm:rounded-[44px] sm:border-[10px] sm:border-zinc-900 sm:shadow-[0_30px_90px_rgba(0,0,0,0.65)] bg-[#F5F6F8] overflow-hidden flex flex-col">
        {/* Desktop-only simulated iOS status bar (mobile browsers already have native status bar) */}
        <div
          className={`hidden sm:flex items-center justify-between px-6 pt-3 pb-1.5 text-[12px] font-semibold select-none shrink-0 z-30 ${
            darkStatusBar ? 'text-zinc-900 bg-transparent' : 'text-zinc-900 bg-transparent'
          }`}
        >
          <span className="tracking-tight">9:41</span>
          <div className="w-24 h-5 bg-zinc-900 rounded-full mx-auto absolute left-1/2 -translate-x-1/2 top-2.5" />
          <div className="flex items-center gap-1.5">
            <Signal className="w-3.5 h-3.5" strokeWidth={2.4} />
            <Wifi className="w-3.5 h-3.5" strokeWidth={2.4} />
            <Battery className="w-4 h-4" strokeWidth={2.4} />
          </div>
        </div>

        {/* Main app canvas */}
        <div className="relative flex-1 flex flex-col overflow-hidden">
          {children}
        </div>

        {/* Desktop-only home indicator */}
        <div className="hidden sm:flex justify-center pb-2 pt-1 bg-transparent pointer-events-none shrink-0 z-20">
          <div className="w-32 h-1 rounded-full bg-zinc-900/20" />
        </div>
      </div>
    </div>
  );
};
