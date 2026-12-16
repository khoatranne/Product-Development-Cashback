import React, { useEffect, useRef, useState } from 'react';
import {
  SlidersHorizontal,
  ClipboardCheck,
  FastForward,
  RotateCcw,
  ArrowLeftRight,
  HandCoins,
  CheckCircle2,
  X,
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
  const [deployVersion, setDeployVersion] = useState<string>('');
  const [pos, setPos] = useState<{ right: number; bottom: number }>({
    right: 12,
    bottom: 96,
  });

  const dragRef = useRef<{
    dragging: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    startRight: number;
    startBottom: number;
  }>({
    dragging: false,
    moved: false,
    startX: 0,
    startY: 0,
    startRight: 12,
    startBottom: 96,
  });

  useEffect(() => {
    const meta = document
      .querySelector('meta[name="deploy-version"]')
      ?.getAttribute('content');
    const legacy = document.getElementById('deploy-version')?.textContent?.trim();
    setDeployVersion(meta || legacy || 'local dev');
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      dragging: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      startRight: pos.right,
      startBottom: pos.bottom,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragRef.current.dragging) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragRef.current.moved = true;
    }
    if (!dragRef.current.moved) return;

    const maxW = Math.min(window.innerWidth, 390) - 56;
    const maxH = Math.min(window.innerHeight, 844) - 56;
    const nextRight = Math.max(8, Math.min(maxW, dragRef.current.startRight - dx));
    const nextBottom = Math.max(16, Math.min(maxH, dragRef.current.startBottom - dy));
    setPos({ right: nextRight, bottom: nextBottom });
  };

  const handlePointerUp = () => {
    const wasMoved = dragRef.current.moved;
    dragRef.current.dragging = false;
    if (!wasMoved) {
      setOpen((v) => !v);
    }
  };

  const activeAppMeta =
    currentApp === 'shopee'
      ? {
          label: 'Shopee',
          pillClass: 'bg-[#EE4D2D]/95 border-orange-300/40',
          dotClass: 'bg-white',
        }
      : currentApp === 'brand'
      ? {
          label: activeBrandName || 'Brand',
          pillClass: 'bg-emerald-600/95 border-emerald-300/40',
          dotClass: 'bg-white',
        }
      : {
          label: 'MoMo',
          pillClass: 'bg-[#A50064]/95 border-pink-300/40',
          dotClass: 'bg-white',
        };

  return (
    <>
      {/* Draggable Floating App Indicator + Demo & Switcher Button */}
      <button
        type="button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragRef.current.dragging = false;
        }}
        style={{ right: `${pos.right}px`, bottom: `${pos.bottom}px` }}
        className={`absolute z-50 touch-none select-none inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full backdrop-blur-md text-white border shadow-[0_6px_20px_rgba(0,0,0,0.28)] active:scale-95 transition-all ${activeAppMeta.pillClass}`}
        aria-label="Mở menu Demo & Chuyển ứng dụng"
        aria-expanded={open}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${activeAppMeta.dotClass} shrink-0`} />
        <span className="text-[11px] font-semibold tracking-tight">
          {activeAppMeta.label}
        </span>
        <span className="w-px h-3 bg-white/30" />
        <SlidersHorizontal className="w-3 h-3 text-white/90" />
        {(clipboardActive || stage1Count > 0) && (
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
        )}
      </button>

      {/* Floating Panel Modal */}
      {open && (
        <div
          className="absolute inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-3 animate-fadeIn"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full rounded-2xl bg-zinc-900/95 backdrop-blur-xl text-white p-3.5 shadow-2xl border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header + Close + Reset */}
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-semibold">
                Demo &amp; App Switcher
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onReset();
                    setOpen(false);
                  }}
                  className="inline-flex items-center gap-1 text-[11px] text-rose-300 hover:text-rose-200 font-medium px-2 py-1 rounded-lg bg-white/5"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="p-1 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300"
                  aria-label="Đóng"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* App Switcher Pill (MoMo ⇄ Shopee) */}
            <div className="flex items-center justify-between gap-2 mb-2.5 bg-white/5 rounded-xl p-1.5 border border-white/10">
              <div
                className="inline-flex items-center rounded-full bg-black/30 p-0.5 border border-white/10"
                role="group"
                aria-label="Chuyển đổi ứng dụng"
              >
                <button
                  type="button"
                  onClick={() => {
                    onSwitchApp('momo');
                    setOpen(false);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold transition ${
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

                <ArrowLeftRight className="w-3 h-3 text-zinc-500 mx-1 shrink-0" />

                <button
                  type="button"
                  onClick={() => {
                    onSwitchApp('shopee');
                    setOpen(false);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold transition ${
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
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[10px] font-bold truncate max-w-[100px]">
                  {activeBrandName}
                </span>
              )}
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

            {/* Version Footer (hidden from main screen, shown only here) */}
            {deployVersion && (
              <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-zinc-400 font-mono">
                <span>Build</span>
                <span className="truncate ml-2">{deployVersion}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
