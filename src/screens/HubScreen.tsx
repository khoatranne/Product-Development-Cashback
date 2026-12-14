import React from 'react';
import {
  ChevronRight,
  Link2,
  Clipboard,
  Pin,
  ArrowRight,
  ArrowLeft,
  MoreHorizontal,
  X,
  Zap,
  PiggyBank,
} from 'lucide-react';
import { LINK_MARKETPLACES, formatVnd } from '../data/mockData';
import { StoreItem, ShopeeProduct } from '../types';
import { BrandHighlightList } from '../components/BrandHighlightList';

interface HubScreenProps {
  isPinned: boolean;
  clipboardProduct: ShopeeProduct | null;
  attachedCount: number;
  onSimulateClipboard: () => void;
  onActivateClipboardBanner: () => void;
  onSelectStore: (store: StoreItem) => void;
  onOpenHistory: () => void;
  pendingCashbackTotal: number;
  confirmedCashbackTotal: number;
  hasTuiThanTai: boolean;
  onBackHome: () => void;
}

export const HubScreen: React.FC<HubScreenProps> = ({
  isPinned,
  clipboardProduct,
  attachedCount,
  onSimulateClipboard,
  onActivateClipboardBanner,
  onSelectStore,
  onOpenHistory,
  pendingCashbackTotal,
  confirmedCashbackTotal,
  hasTuiThanTai,
  onBackHome,
}) => {
  const clipboardActive = clipboardProduct !== null;

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden bg-[#F7F8FA] animate-fadeIn">
      {/* Clean Minimal Light Top Bar */}
      <header className="shrink-0 bg-white/95 backdrop-blur-md px-4 pt-2.5 pb-2.5 flex items-center justify-between border-b border-zinc-100 z-10">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Quay lại Trang chủ MoMo"
            className="w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200/80 text-zinc-800 flex items-center justify-center active:scale-95 transition shrink-0"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={2.2} />
          </button>
          <div className="flex items-center gap-1.5 min-w-0">
            <h1 className="font-display text-[16px] font-bold tracking-tight text-[#1E1C1C] truncate">
              Hoàn Tiền Mua Sắm
            </h1>
            {isPinned && (
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-momo-50 text-momo-600 text-[9.5px] font-bold shrink-0">
                <Pin className="w-2.5 h-2.5" />
                Ghim
              </span>
            )}
          </div>
        </div>

        <div className="inline-flex items-center rounded-full bg-zinc-100 border border-zinc-200/80 px-2 py-1 gap-2 shrink-0">
          <MoreHorizontal className="w-3.5 h-3.5 text-zinc-600" />
          <span className="w-px h-3 bg-zinc-300" />
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Đóng mini-app về Trang chủ MoMo"
            className="text-zinc-600 hover:text-zinc-900"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      <div
        className={`flex-1 overflow-y-auto no-scrollbar ${
          clipboardActive ? 'pb-28' : 'pb-24'
        }`}
      >
        {/* Hero Balance Section (White Mode + Soft Pink Glow, inspired by fintech clean UI) */}
        <div className="relative bg-white px-4 pt-5 pb-5 border-b border-zinc-100 overflow-hidden">
          <div
            className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-72 h-44 rounded-full opacity-45 blur-2xl"
            style={{
              background:
                'radial-gradient(circle, rgba(216,45,139,0.22) 0%, rgba(255,255,255,0) 70%)',
            }}
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-1.5 text-[12px] font-medium text-zinc-500">
              <span>Số dư hoàn tiền của bạn</span>
              <span className="px-1.5 py-0.5 rounded bg-momo-600 text-white text-[8.5px] font-extrabold leading-none">
                mo
              </span>
            </div>

            <p className="font-display mt-1.5 text-[34px] font-bold tracking-[-0.02em] text-[#1E1C1C] leading-none">
              {formatVnd(confirmedCashbackTotal)}
            </p>

            <button
              type="button"
              onClick={onOpenHistory}
              className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-momo-50 border border-momo-200/70 text-[11.5px] font-semibold text-momo-700 active:scale-95 transition"
            >
              <span>Đang chờ đối soát: {formatVnd(pendingCashbackTotal)}</span>
            </button>

            {/* 2 Primary Pill CTAs */}
            <div className="mt-4 w-full grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={
                  clipboardProduct
                    ? onActivateClipboardBanner
                    : onSimulateClipboard
                }
                className="py-2.5 px-3 rounded-full bg-momo-600 hover:bg-momo-700 text-white text-[13px] font-bold shadow-sm shadow-momo-600/20 inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition"
              >
                {clipboardProduct ? (
                  <>
                    <Link2 className="w-4 h-4" />
                    <span>Kích hoạt link</span>
                  </>
                ) : (
                  <>
                    <Clipboard className="w-4 h-4" />
                    <span>Dán link hoàn tiền</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenHistory}
                className="py-2.5 px-3 rounded-full bg-zinc-100 hover:bg-zinc-200/80 text-zinc-900 text-[13px] font-bold inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition"
              >
                <span>Lịch sử hoàn</span>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Clean Stacked Feature Rows (like Cash back / Interest rows) */}
        <div className="px-4 mt-3.5">
          <div className="bg-white rounded-2xl border border-zinc-200/70 shadow-xs divide-y divide-zinc-100 overflow-hidden">
            <button
              type="button"
              onClick={onOpenHistory}
              className="w-full px-3.5 py-3 flex items-center justify-between gap-3 text-left hover:bg-zinc-50/70 transition"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Zap className="w-4 h-4 fill-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-bold text-zinc-900">
                    Hoàn nhanh 48H
                  </p>
                  <p className="text-[11px] text-zinc-500 truncate">
                    Chỉ áp dụng giỏ hàng thường (không Livestream)
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-[12.5px] font-bold text-zinc-900">
                  {formatVnd(pendingCashbackTotal)}
                </span>
                <ChevronRight className="w-4 h-4 text-zinc-400" />
              </div>
            </button>

            <button
              type="button"
              onClick={onOpenHistory}
              className="w-full px-3.5 py-3 flex items-center justify-between gap-3 text-left hover:bg-zinc-50/70 transition"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-momo-50 border border-momo-200/70 text-momo-600 flex items-center justify-center shrink-0">
                  <PiggyBank className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-bold text-zinc-900">
                    {hasTuiThanTai
                      ? 'Đang hoàn về Túi Thần Tài'
                      : 'Sinh lời đến 4%/năm'}
                  </p>
                  <p className="text-[11px] text-zinc-500 truncate">
                    {hasTuiThanTai
                      ? 'Tiền hoàn tự động sinh lời mỗi ngày'
                      : 'Nhận tiền hoàn trực tiếp vào Túi Thần Tài'}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-zinc-400 shrink-0" />
            </button>
          </div>

          {attachedCount > 0 && !clipboardProduct && (
            <div className="mt-2.5 rounded-2xl bg-emerald-50 border border-emerald-200/80 px-3.5 py-2 text-[11.5px] font-semibold text-emerald-800 flex items-center justify-between">
              <span>
                ✅ Đang bật hoàn tiền cho {attachedCount} sản phẩm Shopee
              </span>
              <span className="text-[10px] text-emerald-700 font-bold">
                Mua là ghi nhận
              </span>
            </div>
          )}
        </div>

        {/* Quick Marketplace Row (1-tap access) */}
        <div className="px-4 mt-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[13px] font-extrabold text-zinc-900">
              Sàn TMĐT hỗ trợ chia sẻ link
            </h2>
            <span className="text-[11px] font-medium text-zinc-500">
              Chạm để mở
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {LINK_MARKETPLACES.map((store) => (
              <button
                key={store.id}
                type="button"
                onClick={() => onSelectStore(store)}
                className="bg-white rounded-2xl py-2.5 px-1.5 border border-zinc-200/80 shadow-xs flex flex-col items-center gap-1.5 hover:border-momo-300 active:scale-95 transition"
              >
                <div
                  className="w-9 h-9 rounded-xl text-white font-extrabold text-[12px] flex items-center justify-center shadow-xs"
                  style={{ backgroundColor: store.brandColor }}
                >
                  {store.shortLabel}
                </div>
                <span className="text-[11px] font-bold text-zinc-900 truncate max-w-full">
                  {store.name}
                </span>
                <span className="text-[9.5px] font-bold text-momo-600">
                  {store.cashbackRate}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Brand Highlight Card List (with right-side 2D vector art) */}
        <BrandHighlightList onSelectStore={onSelectStore} />
      </div>

      {/* Smart Clipboard Bottom Banner (Non-blocking 1-tap activation) */}
      {clipboardProduct && (
        <div className="absolute bottom-20 left-3 right-3 z-30 animate-slideUp">
          <button
            type="button"
            onClick={onActivateClipboardBanner}
            className="w-full text-left rounded-2xl bg-zinc-900 text-white px-4 py-3 shadow-[0_12px_28px_rgba(0,0,0,0.28)] border border-white/10 flex items-center justify-between gap-3 active:scale-[0.99] transition"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0 animate-pulse" />
              <div className="min-w-0">
                <p className="text-[12px] font-bold leading-snug truncate">
                  Phát hiện link Shopee: {clipboardProduct.shortTitle}
                </p>
                <p className="text-[11px] font-semibold text-emerald-300 mt-0.5">
                  Hoàn {clipboardProduct.estimatedToastLabel} — Kích hoạt hoàn
                  tiền ngay →
                </p>
              </div>
            </div>
          </button>
        </div>
      )}
    </div>
  );
};
