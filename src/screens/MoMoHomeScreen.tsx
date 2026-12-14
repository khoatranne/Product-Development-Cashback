import React, { useEffect, useRef, useState } from 'react';
import {
  Search,
  Bell,
  MessageSquare,
  ArrowDownUp,
  Wallet,
  QrCode,
  LayoutGrid,
  Eye,
  EyeOff,
  ChevronRight,
  Send,
  Landmark,
  BookOpen,
  Smartphone,
  Wifi,
  Monitor,
  HandCoins,
  CreditCard,
  Home,
  Film,
  Plane,
  ShoppingBag,
  Users,
  PiggyBank,
  Gift,
  Pin,
  Sparkles,
  ArrowLeft,
  X,
  Link2,
  Clipboard,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import { SHOPEE_PRODUCTS, formatVnd } from '../data/mockData';
import { ShopeeProduct } from '../types';
import { SpendingInsightSheet } from '../components/SpendingInsightSheet';

interface MoMoHomeScreenProps {
  isPinned: boolean;
  clipboardProduct: ShopeeProduct | null;
  hasTuiThanTai: boolean;
  momoBalance: number;
  tuiThanTaiBalance: number;
  confirmedCashbackTotal: number;
  pendingCashbackTotal: number;
  onConfirmSearchLink: (product: ShopeeProduct) => void;
  onDismissClipboard: () => void;
  onPinAndOpenHub: () => void;
  onOpenHub: () => void;
  onOpenReceipt: () => void;
  onOpenHistory: () => void;
  onOpenShopee: () => void;
}

function matchShopeeSearchLink(
  query: string,
  clipboardProduct: ShopeeProduct | null
): ShopeeProduct | null {
  const trimmed = query.trim();
  if (!trimmed || !/shp\.ee|shopee\.vn|https?:\/\//i.test(trimmed)) {
    return null;
  }
  const normalized = trimmed.toLowerCase();
  const exact = SHOPEE_PRODUCTS.find(
    (p) =>
      normalized.includes(p.shortUrl.toLowerCase()) ||
      normalized.includes(p.id.toLowerCase())
  );
  if (exact) return exact;
  if (/shp\.ee|shopee\.vn/i.test(normalized)) {
    return clipboardProduct ?? SHOPEE_PRODUCTS[4];
  }
  return null;
}

export const MoMoHomeScreen: React.FC<MoMoHomeScreenProps> = ({
  isPinned,
  clipboardProduct,
  hasTuiThanTai,
  momoBalance,
  tuiThanTaiBalance,
  confirmedCashbackTotal,
  pendingCashbackTotal,
  onConfirmSearchLink,
  onDismissClipboard,
  onPinAndOpenHub,
  onOpenHub,
  onOpenReceipt,
  onOpenHistory,
  onOpenShopee,
}) => {
  const [showBalances, setShowBalances] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSpendingOpen, setIsSpendingOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  const payoutDestination = hasTuiThanTai ? 'Túi Thần Tài' : 'Ví MoMo';
  const showHomeClipboardPill =
    clipboardProduct !== null && !isSearchOpen && !isSpendingOpen;
  const htmsBalanceBadge =
    confirmedCashbackTotal > 0
      ? `+${formatVnd(confirmedCashbackTotal)} HTMS`
      : pendingCashbackTotal > 0
      ? `+${formatVnd(pendingCashbackTotal)} chờ`
      : null;

  useEffect(() => {
    if (isSearchOpen) {
      inputRef.current?.focus();
    }
  }, [isSearchOpen]);

  const matchedProduct = matchShopeeSearchLink(searchQuery, clipboardProduct);
  const searchSuggestions = [
    {
      label: 'Hoàn Tiền Mua Sắm',
      subtitle: 'Mở HTMS Hub • Sàn TMĐT & Thương hiệu',
      action: () => {
        setIsSearchOpen(false);
        setSearchQuery('');
        onOpenHub();
      },
    },
    {
      label: 'Shopee',
      subtitle: 'Mở ứng dụng Shopee Demo',
      action: () => {
        setIsSearchOpen(false);
        setSearchQuery('');
        onOpenShopee();
      },
    },
    {
      label: 'Lịch sử hoàn tiền',
      subtitle: 'Theo dõi đơn đối soát & tiền về Ví',
      action: () => {
        setIsSearchOpen(false);
        setSearchQuery('');
        onOpenHistory();
      },
    },
    {
      label: 'Biên lai thanh toán',
      subtitle: 'Xem lại giao dịch Shopee gần nhất',
      action: () => {
        setIsSearchOpen(false);
        setSearchQuery('');
        onOpenReceipt();
      },
    },
  ].filter((item) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      item.label.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q)
    );
  });

  const quickTopActions = [
    { label: 'Nạp/Rút', icon: ArrowDownUp, action: onOpenReceipt },
    { label: 'Nhận tiền', icon: Wallet, action: onOpenReceipt },
    { label: 'QR Thanh toán', icon: QrCode, action: onOpenReceipt },
    { label: 'Ví tiện ích', icon: LayoutGrid, action: onOpenHub },
  ];

  const primaryServices = [
    { label: 'Chuyển tiền', icon: Send, color: 'text-rose-500', action: onOpenReceipt },
    { label: 'Chuyển tiền Ngân hàng', icon: Landmark, color: 'text-sky-600', action: onOpenReceipt },
    { label: 'Quản lý chi tiêu', icon: BookOpen, color: 'text-teal-500', action: () => setIsSpendingOpen(true) },
    { label: 'Nạp tiền điện thoại', icon: Smartphone, color: 'text-blue-600', action: onOpenReceipt },
    { label: 'Data 4G/5G', icon: Wifi, color: 'text-sky-500', action: onOpenReceipt },
    { label: 'Cộng đồng', icon: Monitor, color: 'text-momo-500', action: onOpenHub },
    { label: 'Vay Nhanh', icon: HandCoins, color: 'text-amber-500', action: onOpenReceipt },
    { label: 'Ví Trả Sau', icon: CreditCard, color: 'text-momo-600', action: onOpenReceipt },
    { label: 'Thanh toán khoản vay', icon: Home, color: 'text-amber-600', action: onOpenReceipt },
    { label: 'Mua vé xem phim', icon: Film, color: 'text-momo-500', action: onOpenHub },
    { label: 'Du lịch - Đi lại', icon: Plane, color: 'text-blue-500', action: onOpenHub },
  ];

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden bg-[#F5F6F8]">
      <div
        className={`flex-1 overflow-y-auto no-scrollbar ${
          showHomeClipboardPill ? 'pb-24' : 'pb-4'
        }`}
      >
        {/* Lime-green gradient top section matching MoMo Home */}
        <div className="bg-gradient-to-b from-[#d8f398] via-[#ebf9cc] to-[#F5F6F8] pt-3 px-3.5 pb-2">
          {/* Search bar + Bell (7) + Chat */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="flex-1 min-w-0 bg-white rounded-full px-3 py-1.5 flex items-center gap-2 shadow-sm border border-black/5 text-left active:scale-[0.99] transition"
            >
            <div className="relative shrink-0 text-zinc-500">
              <Search className="w-4 h-4" />
              <Sparkles className="w-2.5 h-2.5 text-momo-500 absolute -top-1 -right-1" />
            </div>
            <span className="text-[12px] font-normal text-zinc-700 truncate">
              Tìm dịch vụ hoặc dán link Shopee hoàn tiền
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenHistory}
            aria-label="Thông báo"
            className="relative w-8 h-8 rounded-full bg-zinc-700/75 text-white flex items-center justify-center shrink-0 active:scale-95 transition"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute -top-0.5 -right-0.5 min-w-[15px] h-[15px] px-1 rounded-full bg-red-500 text-white text-[9px] font-medium flex items-center justify-center border border-white">
              7
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenReceipt}
            aria-label="Tin nhắn"
            className="w-8 h-8 rounded-full bg-zinc-700/75 text-white flex items-center justify-center shrink-0 active:scale-95 transition"
          >
            <MessageSquare className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Top Quick Actions */}
        <div className="grid grid-cols-4 gap-2 mt-3.5 mb-3">
          {quickTopActions.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className="flex flex-col items-center gap-1.5 active:scale-95 transition"
              >
                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-momo-500 border border-black/5">
                  <Icon className="w-6 h-6" strokeWidth={1.9} />
                </div>
                <span className="text-[11px] font-normal text-zinc-800 text-center leading-tight">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Wallet Balance Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-zinc-200/70 overflow-hidden">
          <div className="px-3 py-2.5 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowBalances((v) => !v)}
              aria-label="Ẩn hoặc hiện số dư"
              className="p-1.5 text-zinc-500 hover:text-zinc-800 rounded-lg shrink-0"
            >
              {showBalances ? (
                <Eye className="w-4 h-4" />
              ) : (
                <EyeOff className="w-4 h-4" />
              )}
            </button>

            <div className="grid grid-cols-3 gap-2 flex-1 min-w-0">
              <button
                type="button"
                onClick={onOpenHistory}
                className="min-w-0 text-left"
              >
                <div className="flex items-center gap-1">
                  <span className="text-[11px] font-semibold text-zinc-700 truncate">
                    Ví MoMo
                  </span>
                  <span className="px-1 py-0.5 rounded bg-momo-600 text-white text-[7px] font-extrabold leading-none shrink-0">
                    mo
                  </span>
                </div>
                <p className="text-[11px] font-bold text-zinc-800 mt-0.5 tracking-wider">
                  {showBalances ? formatVnd(momoBalance) : '********'}
                </p>
                {!hasTuiThanTai && htmsBalanceBadge && (
                  <span className="inline-block mt-0.5 px-1.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[9px] font-bold leading-none">
                    {htmsBalanceBadge}
                  </span>
                )}
              </button>

              <div className="min-w-0 border-l border-zinc-100 pl-2">
                <div className="flex items-center gap-1">
                  <span className="text-[11px] font-semibold text-zinc-700 truncate">
                    Ví Trả Sau
                  </span>
                </div>
                <p className="text-[11px] font-bold text-momo-500 mt-0.5 truncate">
                  Dự phòng 3Tr
                </p>
              </div>

              {hasTuiThanTai ? (
                <button
                  type="button"
                  onClick={onOpenHistory}
                  className="min-w-0 border-l border-zinc-100 pl-2 text-left"
                >
                  <div className="flex items-center gap-1">
                    <span className="text-[11px] font-semibold text-zinc-700 truncate">
                      Túi Thần Tài
                    </span>
                  </div>
                  <p className="text-[11px] font-bold text-zinc-800 mt-0.5 tracking-wider">
                    {showBalances ? formatVnd(tuiThanTaiBalance) : '********'}
                  </p>
                  {htmsBalanceBadge && (
                    <span className="inline-block mt-0.5 px-1.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[9px] font-bold leading-none">
                      {htmsBalanceBadge}
                    </span>
                  )}
                </button>
              ) : (
                <div className="min-w-0 border-l border-zinc-100 pl-2">
                  <div className="flex items-center gap-1">
                    <span className="text-[11px] font-semibold text-zinc-700 truncate">
                      Túi Thần Tài
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-zinc-400 mt-0.5">
                    Chưa mở
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Trung Tâm Tài Chính strip */}
          <button
            type="button"
            onClick={() => setIsSpendingOpen(true)}
            className="w-full bg-[#EEF6FF] hover:bg-[#E4F0FF] px-3 py-2 flex items-center justify-between text-left border-t border-sky-100 transition"
          >
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#0B69C7] min-w-0">
              <HandCoins className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Trung Tâm Tài Chính của Khôi</span>
            </span>
            <ChevronRight className="w-4 h-4 text-[#0B69C7] shrink-0" />
          </button>
        </div>
      </div>

      {/* 4x3 Primary Service Grid */}
      <div className="bg-white mt-2 px-3 py-3.5 border-y border-zinc-200/60">
        <div className="grid grid-cols-4 gap-y-4 gap-x-2">
          {primaryServices.map((srv) => {
            const Icon = srv.icon;
            return (
              <button
                key={srv.label}
                type="button"
                onClick={srv.action}
                className="flex flex-col items-center gap-1.5 active:scale-95 transition"
              >
                <div className="w-10 h-10 rounded-xl bg-zinc-50 flex items-center justify-center">
                  <Icon className={`w-6 h-6 ${srv.color}`} strokeWidth={1.8} />
                </div>
                <span className="text-[10.5px] font-medium text-zinc-800 text-center leading-tight line-clamp-2">
                  {srv.label}
                </span>
              </button>
            );
          })}

          {/* 12th slot: Pinned HTMS shortcut when pinned, else Xem thêm dịch vụ */}
          {isPinned ? (
            <button
              type="button"
              onClick={onOpenHub}
              className="relative flex flex-col items-center gap-1.5 active:scale-95 transition"
            >
              <span className="absolute -top-1.5 right-0 px-1.5 py-0.5 rounded-full bg-momo-600 text-white text-[8px] font-bold inline-flex items-center gap-0.5 shadow-sm z-10">
                <Pin className="w-2 h-2" />
                Ghim
              </span>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-emerald-600" strokeWidth={2} />
              </div>
              <span className="text-[10.5px] font-bold text-momo-700 text-center leading-tight line-clamp-2">
                Hoàn Tiền Mua Sắm
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenHub}
              className="flex flex-col items-center gap-1.5 active:scale-95 transition"
            >
              <div className="w-10 h-10 rounded-xl bg-zinc-50 flex items-center justify-center">
                <LayoutGrid className="w-6 h-6 text-zinc-400" strokeWidth={1.8} />
              </div>
              <span className="text-[10.5px] font-medium text-zinc-700 text-center leading-tight">
                Xem thêm dịch vụ
              </span>
            </button>
          )}
        </div>
      </div>

      {/* MoMo đề xuất Section (featuring Hoàn Tiền Mua Sắm!) */}
      <div className="bg-white mt-2.5 px-3.5 py-3.5 border-y border-zinc-200/60">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[14.5px] font-semibold text-zinc-900">
            MoMo đề xuất
          </h2>
          <button
            type="button"
            onClick={onOpenShopee}
            className="text-[11px] font-medium text-[#EE4D2D] hover:underline"
          >
            Mở Shopee Demo →
          </button>
        </div>

        <div className="grid grid-cols-5 gap-1.5">
          {/* Ngày Tài Lộc */}
          <button
            type="button"
            onClick={onOpenReceipt}
            className="relative flex flex-col items-center gap-1.5 active:scale-95 transition"
          >
            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-full bg-zinc-500 text-white text-[8px] font-bold whitespace-nowrap">
              Săn Duo
            </span>
            <div className="w-11 h-11 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center mt-1">
              <Gift className="w-5 h-5 text-red-500" />
            </div>
            <span className="text-[10px] font-medium text-zinc-800 text-center leading-tight">
              Ngày Tài Lộc
            </span>
          </button>

          {/* Hoàn Tiền Mua Sắm (Primary Entry into HTMS Hub!) */}
          <button
            type="button"
            onClick={onOpenHub}
            className="flex flex-col items-center gap-1.5 active:scale-95 transition group"
          >
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-300/80 flex items-center justify-center mt-1 shadow-sm group-hover:ring-2 group-hover:ring-momo-300 transition">
              <ShoppingBag className="w-5 h-5 text-emerald-600" strokeWidth={2.2} />
            </div>
            <span className="text-[10px] font-normal text-zinc-900 text-center leading-tight">
              Hoàn Tiền Mua Sắm
            </span>
          </button>

          {/* Quỹ */}
          <button
            type="button"
            onClick={onOpenHistory}
            className="flex flex-col items-center gap-1.5 active:scale-95 transition"
          >
            <div className="w-11 h-11 rounded-2xl bg-momo-50 border border-momo-100 flex items-center justify-center mt-1">
              <Users className="w-5 h-5 text-momo-600" />
            </div>
            <span className="text-[10px] font-medium text-zinc-800 text-center leading-tight">
              Quỹ
            </span>
          </button>

          {/* Túi Thần Tài */}
          <button
            type="button"
            onClick={onOpenHistory}
            className="flex flex-col items-center gap-1.5 active:scale-95 transition"
          >
            <div className="w-11 h-11 rounded-2xl bg-amber-50 border border-amber-200/70 flex items-center justify-center mt-1">
              <HandCoins className="w-5 h-5 text-amber-600" />
            </div>
            <span className="text-[10px] font-medium text-zinc-800 text-center leading-tight">
              Túi Thần Tài
            </span>
          </button>

          {/* Heo Đất MoMo */}
          <button
            type="button"
            onClick={onOpenHistory}
            className="flex flex-col items-center gap-1.5 active:scale-95 transition"
          >
            <div className="w-11 h-11 rounded-2xl bg-pink-50 border border-pink-100 flex items-center justify-center mt-1">
              <PiggyBank className="w-5 h-5 text-pink-500" />
            </div>
            <span className="text-[10px] font-medium text-zinc-800 text-center leading-tight">
              Heo Đất MoMo
            </span>
          </button>
        </div>
      </div>

      {/* Có thể bạn quan tâm Banner */}
      <div className="bg-white mt-2.5 px-3.5 py-3.5 border-t border-zinc-200/60">
        <h3 className="text-[14px] font-semibold text-zinc-900 mb-2.5">
          Có thể bạn quan tâm
        </h3>

        <button
          type="button"
          onClick={onOpenHub}
          className="w-full text-left rounded-2xl bg-gradient-to-r from-[#FFF7C2] via-[#FFE97D] to-[#FFD84D] p-3.5 border border-amber-200 shadow-sm flex items-center justify-between gap-3 active:scale-[0.99] transition"
        >
          <div>
            <span className="inline-block px-2 py-0.5 rounded-full bg-momo-600 text-white text-[9px] font-bold mb-1">
              Hoàn Tiền Mua Sắm
            </span>
            <p className="text-[15px] font-extrabold text-zinc-900 leading-tight">
              Hoàn Tiền Mua Sắm
            </p>
            <p className="text-[11px] font-medium text-zinc-700 mt-0.5">
              Tự động hoàn về {payoutDestination} khi mua Shopee, TikTok, Lazada
            </p>
          </div>
          <div className="shrink-0 bg-momo-600 text-white px-2.5 py-1.5 rounded-full text-[10px] font-bold shadow">
            Khám phá →
          </div>
        </button>
      </div>
      </div>

      {/* Home-Level Smart Clipboard Pill (Non-blocking, bypasses Hub) */}
      {showHomeClipboardPill && clipboardProduct && (
        <div className="absolute bottom-2.5 left-3 right-3 z-20 animate-slideUp">
          <div className="w-full rounded-2xl bg-zinc-900 text-white px-3.5 py-2.5 shadow-xl border border-white/10 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onConfirmSearchLink(clipboardProduct)}
              className="flex-1 flex items-center gap-2.5 min-w-0 text-left active:scale-[0.99] transition"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0 animate-pulse" />
              <div className="min-w-0 flex-1">
                <p className="text-[11.5px] font-bold leading-snug truncate">
                  Phát hiện link Shopee: {clipboardProduct.shortTitle}
                </p>
                <p className="text-[10.5px] font-semibold text-emerald-300 truncate mt-0.5">
                  Hoàn dự kiến {clipboardProduct.estimatedToastLabel} →{' '}
                  {payoutDestination}
                </p>
              </div>
              <span className="shrink-0 px-2.5 py-1 rounded-full bg-emerald-500 text-zinc-950 text-[10.5px] font-extrabold">
                Mở Shopee →
              </span>
            </button>

            <button
              type="button"
              aria-label="Đóng gợi ý link"
              onClick={(e) => {
                e.stopPropagation();
                onDismissClipboard();
              }}
              className="p-1 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Quản lý chi tiêu / Missed Cashback Insight Sheet */}
      <SpendingInsightSheet
        open={isSpendingOpen}
        isPinned={isPinned}
        hasTuiThanTai={hasTuiThanTai}
        onClose={() => setIsSpendingOpen(false)}
        onPinAndOpenHub={onPinAndOpenHub}
        onOpenHub={onOpenHub}
        onOpenHistory={onOpenHistory}
      />

      {/* MoMo Main Search Overlay (Original HTMS Direct Link Paste) */}
      {isSearchOpen && (
        <div className="absolute inset-0 z-30 bg-[#F5F6F8] flex flex-col animate-fadeIn">
          {/* Search Input Header */}
          <div className="shrink-0 bg-white px-3 pt-3 pb-2.5 border-b border-zinc-200/80 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setIsSearchOpen(false);
                setSearchQuery('');
              }}
              aria-label="Đóng tìm kiếm"
              className="w-8 h-8 rounded-full hover:bg-zinc-100 flex items-center justify-center text-zinc-700 shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="flex-1 bg-zinc-100 rounded-full px-3 py-1.5 flex items-center gap-2 border border-zinc-200/70 focus-within:border-momo-400 focus-within:bg-white transition">
              <Search className="w-4 h-4 text-zinc-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm dịch vụ hoặc dán link Shopee..."
                className="w-full bg-transparent text-[12.5px] text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Xóa nội dung tìm kiếm"
                  className="text-zinc-400 hover:text-zinc-600 shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar p-3.5 space-y-3">
            {/* Quick-Paste Helper when input is empty */}
            {!searchQuery.trim() && (
              <div className="bg-white rounded-2xl p-3 border border-zinc-200/80 shadow-sm">
                <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-wide mb-2">
                  Dán nhanh vào thanh tìm kiếm
                </p>
                {clipboardProduct ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery(clipboardProduct.shortUrl)}
                    className="w-full text-left rounded-xl bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 px-3 py-2 flex items-center justify-between gap-2 active:scale-[0.99] transition"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Clipboard className="w-4 h-4 text-emerald-600 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-[11.5px] font-bold text-emerald-900 truncate">
                          Dán link vừa sao chép: {clipboardProduct.shortUrl}
                        </p>
                        <p className="text-[10.5px] text-emerald-700 truncate">
                          {clipboardProduct.shortTitle}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10.5px] font-bold text-emerald-700 shrink-0">
                      Dán
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSearchQuery(SHOPEE_PRODUCTS[4].shortUrl)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-momo-50 hover:bg-momo-100 border border-momo-200/80 px-3 py-1.5 text-[11.5px] font-bold text-momo-700 active:scale-[0.99] transition"
                  >
                    <Link2 className="w-3.5 h-3.5" />
                    <span>Dán thử link Shopee mẫu</span>
                  </button>
                )}
              </div>
            )}

            {/* Inline Link Confirmation Card (Original HTMS: no Hub needed) */}
            {matchedProduct ? (
              <div className="bg-white rounded-2xl p-4 border-2 border-momo-400 shadow-sm space-y-3 animate-fadeIn">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-momo-50 text-momo-700 text-[10.5px] font-bold">
                  <Sparkles className="w-3 h-3" />
                  <span>Hoàn Tiền Mua Sắm • Phát hiện link Shopee</span>
                </div>

                <div className="space-y-1">
                  <p className="text-[14px] font-extrabold text-zinc-900 leading-snug">
                    {matchedProduct.shortTitle}
                  </p>
                  <p className="text-[11.5px] text-zinc-500">
                    {matchedProduct.shopName} • Giá{' '}
                    <strong className="text-zinc-800">
                      {formatVnd(matchedProduct.price)}
                    </strong>
                  </p>
                </div>

                <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-semibold text-emerald-800">
                      Ước tính hoàn tiền
                    </p>
                    <p className="text-[10.5px] text-emerald-700">
                      {hasTuiThanTai
                        ? 'Tự động cộng vào Túi Thần Tài'
                        : 'Cộng vào Ví MoMo'}
                    </p>
                  </div>
                  <span className="text-[15px] font-extrabold text-emerald-700">
                    {matchedProduct.estimatedToastLabel}
                  </span>
                </div>

                <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200/80 rounded-xl px-3 py-1.5 font-medium">
                  ⚠️ Không áp dụng đơn Livestream / Video
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery('');
                    onConfirmSearchLink(matchedProduct);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-momo-600 to-momo-500 text-white text-[13px] font-bold shadow-sm flex items-center justify-center gap-1.5 active:scale-[0.99] transition"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Xác nhận & Mở Shopee →</span>
                </button>
              </div>
            ) : (
              /* Standard MoMo Search Suggestions */
              <div className="bg-white rounded-2xl border border-zinc-200/80 shadow-sm divide-y divide-zinc-100">
                {searchSuggestions.length > 0 ? (
                  searchSuggestions.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={item.action}
                      className="w-full px-3.5 py-3 flex items-center justify-between gap-2 text-left hover:bg-zinc-50 active:bg-zinc-100 transition"
                    >
                      <div className="min-w-0">
                        <p className="text-[13px] font-bold text-zinc-900 truncate">
                          {item.label}
                        </p>
                        <p className="text-[11px] text-zinc-500 truncate">
                          {item.subtitle}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-zinc-400 shrink-0" />
                    </button>
                  ))
                ) : (
                  <div className="p-4 text-center text-[12px] text-zinc-500">
                    Không tìm thấy dịch vụ phù hợp. Hãy thử dán link Shopee
                    (vd: <span className="font-mono">https://vn.shp.ee/...</span>).
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
