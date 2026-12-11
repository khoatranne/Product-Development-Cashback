import React, { useState } from 'react';
import {
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  FastForward,
  RotateCcw,
  ArrowLeftRight,
  HandCoins,
  CheckCircle2,
} from 'lucide-react';
import { AppContext, Screen } from '../types';

interface DemoControlsProps {
  currentScreen: Screen;
  currentApp: AppContext;
  activeBrandName?: string;
  onSwitchApp: (target: 'momo' | 'shopee') => void;
  onNavigate: (screen: Screen) => void;
  clipboardActive: boolean;
  clipboardProductLabel?: string;
  onToggleClipboard: () => void;
  onFastForward48h: () => void;
  onFastForwardPayout: () => void;
  onReset: () => void;
  stage1Count: number;
  stage2Count: number;
  hasTuiThanTai: boolean;
  onToggleTuiThanTai: () => void;
}

const SCREEN_LABELS: { id: Screen; label: string }[] = [
  { id: 'home', label: 'MoMo Home' },
  { id: 'receipt', label: 'Biên lai' },
  { id: 'hub', label: 'HTMS Hub' },
  { id: 'shopee', label: 'Shopee' },
  { id: 'history', label: 'Lịch sử' },
];

export const DemoControls: React.FC<DemoControlsProps> = ({
  currentScreen,
  currentApp,
  activeBrandName,
  onSwitchApp,
  onNavigate,
  clipboardActive,
  clipboardProductLabel,
  onToggleClipboard,
  onFastForward48h,
  onFastForwardPayout,
  onReset,
  stage1Count,
  stage2Count,
  hasTuiThanTai,
  onToggleTuiThanTai,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative shrink-0 z-50 bg-zinc-950 text-white px-3 py-1.5 flex items-center justify-between border-b border-white/10 safe-top">
      {/* Active App Switcher Pill (MoMo ⇄ Shopee) */}
      <div className="flex items-center gap-1.5 min-w-0">
        <div
          className="inline-flex items-center rounded-full bg-white/10 p-0.5 border border-white/10"
          role="group"
          aria-label="Chuyển đổi ứng dụng"
        >
          <button
            type="button"
            onClick={() => onSwitchApp('momo')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold transition ${
              currentApp === 'momo'
                ? 'bg-momo-500 text-white shadow-sm'
                : 'text-zinc-300 hover:text-white'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                currentApp === 'momo' ? 'bg-white' : 'bg-momo-400'
              }`}
            />
            <span>MoMo</span>
          </button>

          <ArrowLeftRight className="w-2.5 h-2.5 text-zinc-500 mx-0.5 shrink-0" />

          <button
            type="button"
            onClick={() => onSwitchApp('shopee')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold transition ${
              currentApp === 'shopee'
                ? 'bg-[#EE4D2D] text-white shadow-sm'
                : 'text-zinc-300 hover:text-white'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                currentApp === 'shopee' ? 'bg-white' : 'bg-[#EE4D2D]'
              }`}
            />
            <span>Shopee</span>
          </button>
        </div>

        {currentApp === 'brand' && activeBrandName && (
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[10px] font-bold truncate max-w-[90px]">
            {activeBrandName}
          </span>
        )}
      </div>

      {/* Collapsible Demo Drawer Trigger */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/15 text-[11px] font-semibold text-zinc-100 border border-white/10 active:scale-95 transition shrink-0"
        aria-expanded={open}
      >
        <SlidersHorizontal className="w-3 h-3 text-momo-200" />
        <span>Demo</span>
        {(clipboardActive || stage1Count > 0) && (
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        )}
        {open ? (
          <ChevronUp className="w-3 h-3 text-zinc-400" />
        ) : (
          <ChevronDown className="w-3 h-3 text-zinc-400" />
        )}
      </button>

      {/* Collapsible Drawer inside PhoneFrame */}
      {open && (
        <div className="absolute top-full left-3 right-3 mt-1.5 z-50 rounded-2xl bg-zinc-900/95 backdrop-blur-xl text-white p-3 shadow-2xl border border-white/15 animate-fadeIn">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-semibold">
              Interview Moderator Tools
            </span>
            <button
              type="button"
              onClick={() => {
                onReset();
                setOpen(false);
              }}
              className="inline-flex items-center gap-1 text-[11px] text-rose-300 hover:text-rose-200 font-medium px-2 py-0.5 rounded-md bg-white/5"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          </div>

          {/* Screen switcher */}
          <div className="grid grid-cols-5 gap-1 mb-2.5">
            {SCREEN_LABELS.map((item) => {
              const active = currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate(item.id);
                    setOpen(false);
                  }}
                  className={`py-1.5 px-1 rounded-lg text-[10px] font-semibold transition truncate ${
                    active
                      ? 'bg-momo-500 text-white shadow-sm'
                      : 'bg-white/10 text-zinc-200 hover:bg-white/15'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Quick simulations */}
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={onToggleClipboard}
              className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-left text-[12px] font-medium transition ${
                clipboardActive
                  ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30'
                  : 'bg-white/10 text-zinc-100 hover:bg-white/15'
              }`}
            >
              <span className="flex items-center gap-2 min-w-0">
                <ClipboardCheck className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">
                  {clipboardActive && clipboardProductLabel
                    ? `Clipboard: ${clipboardProductLabel}`
                    : 'Giả lập Clipboard Shopee URL'}
                </span>
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-black/30">
                {clipboardActive ? 'ON' : 'OFF'}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleTuiThanTai}
              className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-left text-[12px] font-medium transition ${
                hasTuiThanTai
                  ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30'
                  : 'bg-white/10 text-zinc-300 hover:bg-white/15'
              }`}
            >
              <span className="flex items-center gap-2 min-w-0">
                <HandCoins className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">
                  Túi Thần Tài (Nhận hoàn tiền)
                </span>
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-black/30">
                {hasTuiThanTai ? 'ON' : 'OFF'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                onFastForward48h();
                setOpen(false);
              }}
              className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-left text-[12px] font-medium bg-gradient-to-r from-momo-600 to-momo-500 hover:brightness-110 active:scale-[0.99] transition shadow-sm"
            >
              <span className="flex items-center gap-2">
                <FastForward className="w-3.5 h-3.5 shrink-0" />
                <span>Fast-Forward 48h (Shopee Sync)</span>
              </span>
              <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded font-semibold">
                Stage 2
              </span>
            </button>

            {stage2Count > 0 && (
              <button
                type="button"
                onClick={() => {
                  onFastForwardPayout();
                  setOpen(false);
                }}
                className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-left text-[12px] font-medium bg-emerald-600 hover:bg-emerald-500 active:scale-[0.99] transition shadow-sm"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">
                    Chi trả hoàn tiền về{' '}
                    {hasTuiThanTai ? 'Túi Thần Tài' : 'Ví'}
                  </span>
                </span>
                <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded font-semibold shrink-0">
                  Stage 3
                </span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
