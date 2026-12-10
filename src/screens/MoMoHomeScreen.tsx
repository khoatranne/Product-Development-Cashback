import React, { useState } from 'react';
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
} from 'lucide-react';

interface MoMoHomeScreenProps {
  isPinned: boolean;
  onOpenHub: () => void;
  onOpenReceipt: () => void;
  onOpenHistory: () => void;
  onOpenShopee: () => void;
}

export const MoMoHomeScreen: React.FC<MoMoHomeScreenProps> = ({
  isPinned,
  onOpenHub,
  onOpenReceipt,
  onOpenHistory,
  onOpenShopee,
}) => {
  const [showBalances, setShowBalances] = useState(false);

  const quickTopActions = [
    { label: 'Nạp/Rút', icon: ArrowDownUp, action: onOpenReceipt },
    { label: 'Nhận tiền', icon: Wallet, action: onOpenReceipt },
    { label: 'QR Thanh toán', icon: QrCode, action: onOpenReceipt },
    { label: 'Ví tiện ích', icon: LayoutGrid, action: onOpenHub },
  ];

  const primaryServices = [
    { label: 'Chuyển tiền', icon: Send, color: 'text-rose-500', action: onOpenReceipt },
    { label: 'Chuyển tiền Ngân hàng', icon: Landmark, color: 'text-sky-600', action: onOpenReceipt },
    { label: 'Quản lý chi tiêu', icon: BookOpen, color: 'text-teal-500', action: onOpenHistory },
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
    <div className="flex-1 overflow-y-auto no-scrollbar bg-[#F5F6F8] pb-4">
      {/* Lime-green gradient top section matching MoMo Home */}
      <div className="bg-gradient-to-b from-[#d8f398] via-[#ebf9cc] to-[#F5F6F8] pt-3 px-3.5 pb-2">
        {/* Search bar + Bell (7) + Chat */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenHub}
            className="flex-1 bg-white rounded-full px-3.5 py-2 flex items-center gap-2 shadow-sm border border-black/5 text-left active:scale-[0.99] transition"
          >
            <div className="relative shrink-0 text-zinc-500">
              <Search className="w-4 h-4" />
              <Sparkles className="w-2.5 h-2.5 text-momo-500 absolute -top-1 -right-1" />
            </div>
            <span className="text-[12.5px] font-medium text-zinc-700 truncate">
              MoMo mới - Trợ thủ Tài chính
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenHistory}
            aria-label="Thông báo"
            className="relative w-9 h-9 rounded-full bg-zinc-700/75 text-white flex items-center justify-center shrink-0 active:scale-95 transition"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center border border-white">
              7
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenReceipt}
            aria-label="Tin nhắn"
            className="w-9 h-9 rounded-full bg-zinc-700/75 text-white flex items-center justify-center shrink-0 active:scale-95 transition"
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
                <span className="text-[11px] font-semibold text-zinc-800 text-center leading-tight">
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
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <span className="text-[11px] font-semibold text-zinc-700 truncate">
                    Ví MoMo
                  </span>
                  <span className="px-1 py-0.5 rounded bg-momo-600 text-white text-[7px] font-extrabold leading-none shrink-0">
                    mo
                  </span>
                </div>
                <p className="text-[11px] font-bold text-zinc-800 mt-0.5 tracking-wider">
                  {showBalances ? '2.450.000đ' : '********'}
                </p>
              </div>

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

              <div className="min-w-0 border-l border-zinc-100 pl-2">
                <div className="flex items-center gap-1">
                  <span className="text-[11px] font-semibold text-zinc-700 truncate">
                    Túi Thần Tài
                  </span>
                </div>
                <p className="text-[11px] font-bold text-zinc-800 mt-0.5 tracking-wider">
                  {showBalances ? '1.280.000đ' : '********'}
                </p>
              </div>
            </div>
          </div>

          {/* Trung Tâm Tài Chính strip */}
          <button
            type="button"
            onClick={onOpenHistory}
            className="w-full bg-[#EEF6FF] hover:bg-[#E4F0FF] px-3 py-2 flex items-center justify-between text-left border-t border-sky-100 transition"
          >
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#0B69C7]">
              <HandCoins className="w-3.5 h-3.5" />
              <span>Trung Tâm Tài Chính của Khôi</span>
            </span>
            <ChevronRight className="w-4 h-4 text-[#0B69C7]" />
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
          <h2 className="text-[15px] font-extrabold text-zinc-900">
            MoMo đề xuất
          </h2>
          <button
            type="button"
            onClick={onOpenShopee}
            className="text-[11px] font-bold text-[#EE4D2D] hover:underline"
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
            className="relative flex flex-col items-center gap-1.5 active:scale-95 transition group"
          >
            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-full bg-momo-600 text-white text-[8px] font-bold whitespace-nowrap shadow-sm">
              Đến 12%
            </span>
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-300/80 flex items-center justify-center mt-1 shadow-sm group-hover:ring-2 group-hover:ring-momo-300 transition">
              <ShoppingBag className="w-5 h-5 text-emerald-600" strokeWidth={2.2} />
            </div>
            <span className="text-[10px] font-bold text-zinc-900 text-center leading-tight">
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
        <h3 className="text-[14px] font-extrabold text-zinc-900 mb-2.5">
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
              Nhận quà Tiền mặt
            </p>
            <p className="text-[11px] font-medium text-zinc-700 mt-0.5">
              Mua Shopee, TikTok, Lazada hoàn ngay về Ví
            </p>
          </div>
          <div className="shrink-0 bg-momo-600 text-white px-2.5 py-1.5 rounded-full text-[10px] font-bold shadow">
            Khám phá →
          </div>
        </button>
      </div>
    </div>
  );
};
