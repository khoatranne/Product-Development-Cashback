import React from 'react';
import {
  ChevronRight,
  Link2,
  Clipboard,
  Pin,
  ArrowUpRight,
  Sparkles,
  ArrowLeft,
  MoreHorizontal,
  X,
} from 'lucide-react';
import {
  DIRECT_BRANDS,
  LINK_MARKETPLACES,
  formatVnd,
} from '../data/mockData';
import { StoreItem, ShopeeProduct } from '../types';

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
    <div className="relative flex-1 flex flex-col overflow-hidden bg-[#F5F6F8] animate-fadeIn">
      {/* Sticky Mini-App Top Navigation Bar */}
      <div className="shrink-0 bg-momo-600 text-white px-4 pt-2.5 pb-2 flex items-center justify-between border-b border-white/10 z-10">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 text-[11.5px] font-bold active:scale-95 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Trang chủ MoMo</span>
        </button>

        <div className="inline-flex items-center rounded-full bg-black/20 border border-white/20 px-2 py-1 gap-2">
          <MoreHorizontal className="w-3.5 h-3.5 text-white/90" />
          <span className="w-px h-3 bg-white/25" />
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Đóng mini-app về Trang chủ MoMo"
            className="text-white/90 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div
        className={`flex-1 overflow-y-auto no-scrollbar ${
          clipboardActive ? 'pb-24' : 'pb-6'
        }`}
      >
        {/* Top MoMo Mini-App Header */}
        <div className="bg-gradient-to-br from-momo-600 via-momo-600 to-momo-500 text-white pt-2 pb-5 px-4 rounded-b-[26px] shadow-sm">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-[19px] font-extrabold tracking-tight">
                  Hoàn Tiền Mua Sắm
                </h1>
                {isPinned && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-semibold">
                    <Pin className="w-2.5 h-2.5" />
                    Đã ghim
                  </span>
                )}
              </div>
              <p className="text-[12px] text-white/85 mt-0.5">
                {hasTuiThanTai
                  ? 'Chọn sàn hoặc chia sẻ link — hoàn tiền tự động vào Túi Thần Tài'
                  : 'Chọn sàn hoặc chia sẻ link để tự động hoàn tiền về Ví'}
              </p>
            </div>
          </div>

          {/* Cashback summary cards */}
          <button
            type="button"
            onClick={onOpenHistory}
            className="mt-3.5 w-full bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl p-3 flex items-center justify-between text-left active:scale-[0.99] transition"
          >
            <div className="grid grid-cols-2 gap-3 flex-1">
              <div>
                <p className="text-[10px] text-white/75 font-medium">
                  Đang chờ đối soát
                </p>
                <p className="text-[15px] font-extrabold text-white mt-0.5">
                  {formatVnd(pendingCashbackTotal)}
                </p>
              </div>
              <div className="border-l border-white/20 pl-3">
                <p className="text-[10px] text-white/75 font-medium">
                  {hasTuiThanTai ? 'Đã vào Túi Thần Tài' : 'Đã về Ví MoMo'}
                </p>
                <p className="text-[15px] font-extrabold text-emerald-200 mt-0.5">
                  {formatVnd(confirmedCashbackTotal)}
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-white/80 shrink-0 ml-2" />
          </button>
        </div>

        {/* Auto-Paste Link Box (auto-populates when user copies a Shopee link) */}
        <div className="px-4 mt-3.5">
          <div
            className={`bg-white rounded-2xl p-2.5 border shadow-sm transition ${
              clipboardProduct
                ? 'border-emerald-400 ring-2 ring-emerald-100'
                : 'border-zinc-200/80'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0 pl-1">
                <Link2
                  className={`w-4 h-4 shrink-0 ${
                    clipboardProduct ? 'text-emerald-600' : 'text-momo-600'
                  }`}
                />
                <div className="min-w-0">
                  {clipboardProduct ? (
                    <>
                      <div className="flex items-center gap-1.5">
                        <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-extrabold uppercase">
                          Tự động dán
                        </span>
                        <span className="text-[11px] font-bold text-zinc-900 truncate">
                          {clipboardProduct.shortTitle}
                        </span>
                      </div>
                      <p className="text-[11px] text-emerald-700 font-mono truncate">
                        {clipboardProduct.shortUrl}
                      </p>
                    </>
                  ) : (
                    <span className="text-[12px] text-zinc-500 truncate block">
                      Dán hoặc chia sẻ link sản phẩm...
                    </span>
                  )}
                </div>
              </div>

              {clipboardProduct ? (
                <button
                  type="button"
                  onClick={onActivateClipboardBanner}
                  className="shrink-0 px-3 py-1.5 rounded-xl bg-gradient-to-r from-momo-600 to-momo-500 text-white text-[11px] font-bold shadow-sm active:scale-95 transition"
                >
                  Kích hoạt
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onSimulateClipboard}
                  className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-momo-50 text-momo-700 hover:bg-momo-100 transition"
                >
                  <Clipboard className="w-3.5 h-3.5" />
                  <span>Giả lập copy link</span>
                </button>
              )}
            </div>
          </div>

          {attachedCount > 0 && !clipboardProduct && (
            <div className="mt-2 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-[11px] font-semibold text-emerald-800 flex items-center justify-between">
              <span>
                ✅ Đang bật hoàn tiền cho {attachedCount} sản phẩm Shopee
              </span>
              <span className="text-[10px] text-emerald-700">
                Mua là ghi nhận
              </span>
            </div>
          )}
        </div>

        {/* Static 1-Line Eligibility Badge (No Scrolling Ticker) */}
        <div className="px-4 mt-3">
          <div className="rounded-xl bg-amber-50 border border-amber-200/90 px-3 py-2 text-[11px] font-semibold text-amber-900 leading-snug">
            ⚠️ Chỉ áp dụng giỏ hàng thường — Đơn Livestream / Video sẽ không được
            hoàn tiền.
          </div>
        </div>

        {/* Section 1: 4 Link-Supported Marketplaces */}
        <div className="px-4 mt-4">
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-[13px] font-extrabold text-zinc-900">
              Sàn TMĐT
            </h2>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-momo-50 text-momo-700 text-[10px] font-bold border border-momo-200/70">
              <Sparkles className="w-2.5 h-2.5" />
              Hỗ trợ Chia sẻ link
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {LINK_MARKETPLACES.map((store) => (
              <button
                key={store.id}
                type="button"
                onClick={() => onSelectStore(store)}
                className="bg-white rounded-2xl p-3 border border-zinc-200/80 shadow-sm text-left hover:border-momo-300 active:scale-[0.98] transition flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-2">
                  <div
                    className="w-10 h-10 rounded-xl text-white font-extrabold text-[13px] flex items-center justify-center shadow-sm shrink-0"
                    style={{ backgroundColor: store.brandColor }}
                  >
                    {store.shortLabel}
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-momo-50 text-momo-700 text-[10px] font-bold">
                    {store.cashbackRate}
                  </span>
                </div>

                <div className="mt-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[13px] font-bold text-zinc-900">
                      {store.name}
                    </p>
                    <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
                  </div>
                  <p className="text-[10px] font-medium text-emerald-700 mt-0.5">
                    vd: {store.estimatedToastLabel}/đơn • Chia sẻ link
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Section 2: Direct Brands */}
        <div className="px-4 mt-5">
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-[13px] font-extrabold text-zinc-900">
              Thương hiệu trực tiếp
            </h2>
            <span className="text-[11px] font-medium text-zinc-500">
              Chạm để mở ngay (1.5s)
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {DIRECT_BRANDS.map((brand) => (
              <button
                key={brand.id}
                type="button"
                onClick={() => onSelectStore(brand)}
                className="bg-white rounded-2xl p-3 border border-zinc-200/80 shadow-sm text-left hover:border-momo-300 active:scale-[0.98] transition"
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="w-9 h-9 rounded-xl text-white font-extrabold text-[11px] flex items-center justify-center shadow-sm shrink-0"
                    style={{ backgroundColor: brand.brandColor }}
                  >
                    {brand.shortLabel}
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                    Hoàn {brand.cashbackRate}
                  </span>
                </div>
                <p className="text-[13px] font-bold text-zinc-900 mt-2.5">
                  {brand.name}
                </p>
                <p className="text-[10px] text-zinc-500 mt-0.5">
                  vd: {brand.estimatedToastLabel}/đơn • 0 popup
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Smart Clipboard Bottom Banner (Non-blocking 1-tap activation) */}
      {clipboardProduct && (
        <div className="absolute bottom-3 left-3 right-3 z-30 animate-slideUp">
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
