import React, { useState } from 'react';
import {
  Clock,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  FastForward,
  ArrowLeft,
  Headphones,
  Home,
  Search,
  Info,
  Zap,
  Gift,
} from 'lucide-react';
import { CashbackOrder } from '../types';
import { formatVnd } from '../data/mockData';
import { MissingOrderSheet } from '../components/MissingOrderSheet';

type HistoryFilter = 'all' | 'done' | 'pending' | 'rejected' | 'fast48h';

interface HistoryScreenProps {
  orders: CashbackOrder[];
  hasTuiThanTai: boolean;
  onReportMissing: (orderId: string, orderCode: string) => void;
  onFastForward48h: () => void;
  onGoToHub: () => void;
  onBackHome: () => void;
}

export const HistoryScreen: React.FC<HistoryScreenProps> = ({
  orders,
  hasTuiThanTai,
  onReportMissing,
  onFastForward48h,
  onGoToHub,
  onBackHome,
}) => {
  const [reportingOrder, setReportingOrder] = useState<CashbackOrder | null>(
    null
  );
  const [filter, setFilter] = useState<HistoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const payoutDestination = hasTuiThanTai ? 'Túi Thần Tài' : 'Ví MoMo';

  const pendingTotal = orders
    .filter((o) => o.stage < 3)
    .reduce((sum, o) => sum + o.cashbackAmount, 0);

  const confirmedWalletTotal = orders
    .filter((o) => o.stage === 3)
    .reduce((sum, o) => sum + o.cashbackAmount, 0);

  const expectedTotal = pendingTotal + confirmedWalletTotal;
  const hasStage1 = orders.some((o) => o.stage === 1);

  const filteredOrders = orders.filter((order) => {
    if (filter === 'done' && order.stage !== 3) return false;
    if (filter === 'pending' && order.stage === 3) return false;
    if (filter === 'rejected') return false;
    if (filter === 'fast48h' && order.stage !== 1) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      return (
        order.orderCode.toLowerCase().includes(q) ||
        order.productName.toLowerCase().includes(q) ||
        order.storeName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden bg-[#F7F8FA] animate-fadeIn">
      {/* Soft Pink-White Header matching Official Lịch sử hoàn tiền */}
      <header className="shrink-0 bg-gradient-to-b from-[#FCE7F3] to-white px-4 pt-3 pb-2.5 flex items-center justify-between border-b border-pink-100/80 z-10">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onGoToHub}
            aria-label="Quay lại HTMS"
            className="w-8 h-8 rounded-full hover:bg-black/5 flex items-center justify-center text-zinc-900 active:scale-95 transition shrink-0"
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={2.1} />
          </button>
          <h1 className="text-[17px] font-bold tracking-tight text-zinc-900 truncate">
            Lịch sử hoàn tiền
          </h1>
        </div>

        <div className="inline-flex items-center rounded-full bg-white border border-zinc-200/80 px-2 py-1 gap-2 shadow-xs shrink-0">
          <button
            type="button"
            onClick={onGoToHub}
            aria-label="Hỗ trợ"
            className="text-zinc-700 hover:text-zinc-900"
          >
            <Headphones className="w-3.5 h-3.5" />
          </button>
          <span className="w-px h-3 bg-zinc-300" />
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Về Trang chủ MoMo"
            className="text-zinc-700 hover:text-zinc-900"
          >
            <Home className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-3.5 pb-24 space-y-3.5">
        {/* Top Summary Card (matching screenshot 2) */}
        <div className="bg-white rounded-2xl border border-pink-100 shadow-xs overflow-hidden">
          <div className="p-3.5 space-y-2.5 bg-gradient-to-br from-pink-50/50 via-white to-white">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-zinc-900">
                <Search className="w-4 h-4 text-momo-600" />
                Tổng tiền hoàn dự kiến
                <Info className="w-3.5 h-3.5 text-sky-600" />
              </span>
              <span className="text-[16px] font-extrabold text-zinc-900">
                {formatVnd(expectedTotal)}
              </span>
            </div>

            <div className="pt-2 border-t border-dashed border-zinc-200 space-y-1.5 text-[12.5px]">
              <div className="flex items-center justify-between text-zinc-700">
                <span>Tiền chờ xác nhận</span>
                <span className="font-bold text-zinc-900">
                  {formatVnd(pendingTotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-zinc-700">
                <span>Tiền đã hoàn</span>
                <span className="font-bold text-zinc-900">
                  {formatVnd(confirmedWalletTotal)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold text-[12px]">
                  <Zap className="w-3.5 h-3.5" />
                  Hoàn Nhanh 48H
                </span>
                <span className="font-bold text-emerald-600">
                  {formatVnd(pendingTotal)}
                </span>
              </div>
            </div>
          </div>

          <div className="px-3.5 py-2.5 bg-pink-50/40 border-t border-pink-100/70 flex items-center justify-between gap-2">
            <span className="text-[11.5px] font-medium text-zinc-800 truncate">
              {hasTuiThanTai
                ? 'Đang tự động sinh lời tại Túi Thần Tài'
                : 'Thêm tiền lời khi hoàn tiền về Túi'}
            </span>
            <button
              type="button"
              onClick={onGoToHub}
              className="text-[12px] font-bold text-momo-600 shrink-0 hover:underline"
            >
              {hasTuiThanTai ? 'Chi tiết' : 'Thử ngay'}
            </button>
          </div>
        </div>

        {/* Section Header + Search + Filters */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[14px] font-extrabold text-zinc-900">
              Lịch sử hoàn tiền
              <Info className="w-3.5 h-3.5 text-sky-600" />
            </span>

            {hasStage1 && (
              <button
                type="button"
                onClick={onFastForward48h}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-momo-600 text-white text-[10.5px] font-bold shadow-xs active:scale-95 transition"
              >
                <FastForward className="w-3 h-3" />
                <span>Tua nhanh 48h</span>
              </button>
            )}
          </div>

          {/* Search Input */}
          <div className="bg-white rounded-full border border-zinc-200 px-3.5 py-2 flex items-center gap-2 shadow-xs">
            <Search className="w-4 h-4 text-zinc-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Nhập mã đơn hàng để tìm kiếm"
              className="flex-1 bg-transparent text-[12.5px] text-zinc-800 placeholder:text-zinc-400 focus:outline-none"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {(
              [
                ['all', 'Tất cả'],
                ['done', 'Đã hoàn'],
                ['pending', 'Chờ xác nhận'],
                ['rejected', 'Bị từ chối'],
                ['fast48h', 'Hoàn Nhanh 48H'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`px-3 py-1 rounded-full text-[11.5px] font-semibold whitespace-nowrap border transition ${
                  filter === key
                    ? 'bg-pink-50 border-momo-500 text-momo-600'
                    : 'bg-white border-zinc-200 text-zinc-600'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* First-order 10k Promo Row (matching screenshot 2) */}
        {(filter === 'all' || filter === 'pending') && !searchQuery.trim() && (
          <button
            type="button"
            onClick={onGoToHub}
            className="w-full text-left bg-white rounded-2xl border border-zinc-200/80 shadow-xs p-3 flex items-center justify-between gap-2.5 active:scale-[0.99] transition"
          >
            <div className="flex items-start gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-pink-50 border border-pink-100 flex items-center justify-center text-momo-600 shrink-0">
                <Gift className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[12.5px] font-bold text-zinc-900 leading-snug">
                  Mua đơn đầu tiên - MoMo tặng thêm 10k
                </p>
                <p className="text-[10.5px] text-zinc-500 mt-0.5">
                  Bạn cần mua trước{' '}
                  <span className="text-orange-500 font-medium">
                    14:24 - 30/12/2026
                  </span>
                </p>
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[13px] font-extrabold text-zinc-900">
                10.000đ
              </p>
              <p className="text-[9.5px] font-bold text-momo-600 uppercase mt-0.5">
                CHỜ BẠN MUA HÀNG
              </p>
            </div>
          </button>
        )}

        {/* Dynamic Cashback Orders */}
        {filteredOrders.map((order) => {
          const isStage1 = order.stage === 1;
          const isStage2 = order.stage === 2;
          const isStage3 = order.stage === 3;

          return (
            <div
              key={order.id}
              className="bg-white rounded-2xl p-3.5 border border-zinc-200/80 shadow-xs space-y-2.5 animate-fadeIn"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5 min-w-0">
                  <div
                    className="w-9 h-9 rounded-xl text-white font-extrabold text-[11px] flex items-center justify-center shrink-0"
                    style={{ backgroundColor: order.storeColor }}
                  >
                    {order.storeName.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] font-bold text-zinc-900 truncate">
                      {order.productName}
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      {order.storeName} • Đơn {formatVnd(order.orderAmount)} •{' '}
                      {order.createdAtLabel}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <p className="text-[14px] font-extrabold text-momo-600">
                    +{formatVnd(order.cashbackAmount)}
                  </p>
                  <p className="text-[10px] text-zinc-400 font-mono">
                    {order.orderCode}
                  </p>
                </div>
              </div>

              {isStage1 && (
                <div className="rounded-xl bg-amber-50 border border-amber-200/80 px-3 py-2 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                  <p className="text-[11.5px] font-bold text-amber-900">
                    Đang ghi nhận từ {order.storeName} (Chờ đối soát 48–72h)
                  </p>
                </div>
              )}

              {isStage2 && (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 space-y-1">
                  <div className="flex items-center gap-1.5 text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <p className="text-[11.5px] font-bold">
                      {order.storeName} đã xác nhận đơn hàng!
                    </p>
                  </div>
                  <p className="text-[10.5px] text-emerald-700 font-medium pl-5">
                    Dự kiến tiền về {payoutDestination}:{' '}
                    <strong>{order.payoutDaysLeft ?? '30–60 ngày'}</strong>
                  </p>
                </div>
              )}

              {isStage3 && (
                <div className="rounded-xl bg-momo-50 border border-momo-200/70 px-3 py-2 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-momo-600 shrink-0" />
                  <p className="text-[11.5px] font-bold text-momo-800">
                    {hasTuiThanTai
                      ? `Đã tự động cộng +${formatVnd(order.cashbackAmount)} vào Túi Thần Tài`
                      : `Đã cộng +${formatVnd(order.cashbackAmount)} vào Ví MoMo`}
                  </p>
                </div>
              )}

              {/* 3-Step Progress Bar */}
              <div className="pt-0.5">
                <div className="flex items-center justify-between gap-1 mb-1.5">
                  <div
                    className={`h-1.5 flex-1 rounded-full ${
                      order.stage >= 1 ? 'bg-momo-600' : 'bg-zinc-200'
                    }`}
                  />
                  <div
                    className={`h-1.5 flex-1 rounded-full ${
                      order.stage >= 2 ? 'bg-momo-600' : 'bg-zinc-200'
                    }`}
                  />
                  <div
                    className={`h-1.5 flex-1 rounded-full ${
                      order.stage >= 3 ? 'bg-emerald-500' : 'bg-zinc-200'
                    }`}
                  />
                </div>

                <div className="grid grid-cols-3 gap-1 text-[10px] leading-tight">
                  <div className="font-bold text-momo-700">
                    1. Kích hoạt link
                  </div>
                  <div
                    className={`text-center ${
                      order.stage >= 2
                        ? 'font-bold text-momo-700'
                        : 'font-semibold text-amber-600'
                    }`}
                  >
                    2. {order.storeName} duyệt
                  </div>
                  <div
                    className={`text-right ${
                      order.stage >= 3
                        ? 'font-bold text-emerald-700'
                        : 'font-medium text-zinc-400'
                    }`}
                  >
                    3. Về {hasTuiThanTai ? 'Túi' : 'Ví'}
                  </div>
                </div>
              </div>

              {isStage2 && (
                <div className="pt-1 border-t border-zinc-100 flex items-center justify-between">
                  {order.isReportedMissing ? (
                    <span className="text-[11px] font-semibold text-emerald-700">
                      ✓ Đã gửi yêu cầu tra soát ({order.orderCode})
                    </span>
                  ) : (
                    <>
                      <span className="text-[11px] text-zinc-500">
                        Sai số tiền hoặc thiếu đơn?
                      </span>
                      <button
                        type="button"
                        onClick={() => setReportingOrder(order)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-[11px] font-bold transition"
                      >
                        <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                        <span>Báo thiếu đơn</span>
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {filteredOrders.length === 0 && (
          <div className="bg-white rounded-2xl border border-zinc-200/80 p-5 text-center text-[12px] text-zinc-500">
            Không có đơn hàng phù hợp với bộ lọc hiện tại.
          </div>
        )}
      </div>

      <MissingOrderSheet
        order={reportingOrder}
        onClose={() => setReportingOrder(null)}
        onSubmitReport={(orderId, submittedCode) => {
          onReportMissing(orderId, submittedCode);
          setReportingOrder(null);
        }}
      />
    </div>
  );
};
