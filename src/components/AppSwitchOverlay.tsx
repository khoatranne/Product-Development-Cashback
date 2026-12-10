import React from 'react';
import { ArrowRight, Smartphone } from 'lucide-react';
import { AppSwitchTransition } from '../types';

interface AppSwitchOverlayProps {
  transition: AppSwitchTransition | null;
}

export const AppSwitchOverlay: React.FC<AppSwitchOverlayProps> = ({
  transition,
}) => {
  if (!transition) return null;

  const renderBadge = (ctx: 'momo' | 'shopee' | 'brand') => {
    if (ctx === 'momo') {
      return (
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-momo-600 to-momo-500 text-white font-extrabold text-[13px] flex flex-col items-center justify-center shadow-lg shadow-momo-500/30 border border-white/20">
          <span>mo</span>
          <span className="-mt-1">mo</span>
        </div>
      );
    }
    if (ctx === 'shopee') {
      return (
        <div className="w-14 h-14 rounded-2xl bg-[#EE4D2D] text-white font-extrabold text-[22px] flex items-center justify-center shadow-lg shadow-orange-600/30 border border-white/20">
          S
        </div>
      );
    }
    return (
      <div
        className="w-14 h-14 rounded-2xl text-white font-extrabold text-[12px] flex items-center justify-center shadow-lg border border-white/20"
        style={{ backgroundColor: transition.brandColor ?? '#18181B' }}
      >
        Web
      </div>
    );
  };

  return (
    <div className="absolute inset-0 z-40 bg-zinc-950/88 backdrop-blur-md flex flex-col items-center justify-center px-6 text-center animate-fadeIn">
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-zinc-200 text-[11px] font-semibold border border-white/10 mb-5">
        <Smartphone className="w-3.5 h-3.5 text-momo-300" />
        <span>Chuyển ứng dụng</span>
      </div>

      <div className="flex items-center gap-3.5 mb-5">
        <div className="opacity-70 scale-90">{renderBadge(transition.from)}</div>
        <div className="flex items-center gap-1 text-white/80 animate-pulse">
          <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
          <ArrowRight className="w-5 h-5" />
        </div>
        <div className="scale-105">{renderBadge(transition.to)}</div>
      </div>

      <p className="text-[14px] font-bold text-white tracking-tight">
        {transition.label}
      </p>
    </div>
  );
};
