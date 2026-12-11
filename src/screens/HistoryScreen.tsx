import React, { useState } from 'react';
import {
  Clock,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  FastForward,
  ArrowLeft,
  MoreHorizontal,
  X,
} from 'lucide-react';
import { CashbackOrder } from '../types';
import { formatVnd } from '../data/mockData';
import { MissingOrderSheet } from '../components/MissingOrderSheet';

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
  const payoutDestination = hasTuiThanTai ? 'Túi Thần Tài' : 'Ví MoMo';

  const pendingTotal = orders
    .filter((o) => o.stage < 3)
    .reduce((sum, o) => sum + o.cashbackAmount, 0);

  const confirmedWalletTotal = orders
    .filter((o) => o.stage === 3)
    .reduce((sum, o) => sum + o.cashbackAmount, 0);

  const hasStage1 = orders.some((o) => o.stage === 1);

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

      {/* Header */}
      <div className="bg-gradient-to-br from-momo-600 to-momo-500 text-white pt-2 pb-5 px-4 rounded-b-[26px] shadow-sm shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-[19px] font-extrabold tracking-tight">
              Lịch sử hoàn tiền
            </h1>
            <p className="text-[12px] text-white/85 mt-0.5">
              Theo dõi 2 bước đối soát minh bạch
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToHub}
            className="px-3 py-1.5 rounded-full bg-white/20 text-[11px] font-bold hover:bg-white/25"
          >
            + Mua sắm
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5 mt-3.5">
          <div className="rounded-2xl bg-white/15 border border-white/20 p-3">
            <p className="text-[10px] text-white/80 font-medium">
              Đang chờ xử lý
            </p>
            <p className="text-[16px] font-extrabold mt-0.5">
              {formatVnd(pendingTotal)}
            </p>
          </div>
          <div className="rounded-2xl bg-white/15 border border-white/20 p-3">
            <p className="text-[10px] text-white/80 font-medium">
              {hasTuiThanTai ? 'Đã vào Túi Thần Tài' : 'Đã về Ví MoMo'}
            </p>
            <p className="text-[16px] font-extrabold text-emerald-200 mt-0.5">
              {formatVnd(confirmedWalletTotal)}
            </p>
          </div>
        </div>
      </div>

      {/* Order List */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
        {hasStage1 && (
          <div className="rounded-2xl bg-momo-50 border border-momo-200 px-3.5 py-2.5 flex items-center justify-between gap-2">
            <p className="text-[11px] font-semibold text-momo-800">
              Đang có đơn chờ đối soát 48–72h.
            </p>
            <button
              type="button"
              onClick={onFastForward48h}
              className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-momo-600 text-white text-[11px] font-bold active:scale-95 transition"
            >
              <FastForward className="w-3 h-3" />
              <span>Tua nhanh 48h</span>
            </button>
          </div>
        )}

        {orders.map((order) => {
          const isStage1 = order.stage === 1;
          const isStage2 = order.stage === 2;
          const isStage3 = order.stage === 3;

          return (
            <div
              key={order.id}
              className="bg-white rounded-2xl p-4 border border-zinc-200/80 shadow-sm space-y-3 animate-fadeIn"
            >
              {/* Top row */}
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

              {/* Status Banner */}
              {isStage1 && (
                <div className="rounded-xl bg-amber-50 border border-amber-200/80 px-3 py-2 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                  <p className="text-[12px] font-bold text-amber-900">
                    Đang ghi nhận từ {order.storeName} (Chờ đối soát 48–72h)
                  </p>
                </div>
              )}

              {isStage2 && (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 space-y-1">
                  <div className="flex items-center gap-1.5 text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <p className="text-[12px] font-bold">
                      {order.storeName} đã xác nhận đơn hàng!
                    </p>
                  </div>
                  <p className="text-[11px] text-emerald-700 font-medium pl-5">
                    Dự kiến tiền về {payoutDestination}:{' '}
                    <strong>{order.payoutDaysLeft ?? '30–60 ngày'}</strong>
                  </p>
                </div>
              )}

              {isStage3 && (
                <div className="rounded-xl bg-momo-50 border border-momo-200/70 px-3 py-2 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-momo-600 shrink-0" />
                  <p className="text-[12px] font-bold text-momo-800">
                    {hasTuiThanTai
                      ? `Đã tự động cộng +${formatVnd(order.cashbackAmount)} vào Túi Thần Tài`
                      : `Đã cộng +${formatVnd(order.cashbackAmount)} vào Ví MoMo`}
                  </p>
                </div>
              )}

              {/* 3-Step Progress Bar */}
              <div className="pt-1">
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
                    1. Đã kích hoạt link
                    <span className="block text-[9px] font-medium text-emerald-600">
                      Hoàn tất
                    </span>
                  </div>
                  <div
                    className={`text-center ${
                      order.stage >= 2
                        ? 'font-bold text-momo-700'
                        : 'font-semibold text-amber-600'
                    }`}
                  >
                    2. {order.storeName} xác nhận
                    <span className="block text-[9px] font-medium">
                      {order.stage >= 2 ? 'Đã xác nhận' : 'Đang chờ (48–72h)'}
                    </span>
                  </div>
                  <div
                    className={`text-right ${
                      order.stage >= 3
                        ? 'font-bold text-emerald-700'
                        : 'font-medium text-zinc-400'
                    }`}
                  >
                    {hasTuiThanTai
                      ? '3. Về Túi Thần Tài'
                      : '3. Tiền về Ví MoMo'}
                    <span className="block text-[9px]">
                      {order.stage >= 3
                        ? 'Đã nhận'
                        : order.stage === 2
                        ? '30–60 ngày'
                        : 'Chờ bước 2'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Stage 2 Fallback: Báo thiếu đơn */}
              {isStage2 && (
                <div className="pt-1 border-t border-zinc-100 flex items-center justify-between">
                  {order.isReportedMissing ? (
                    <span className="text-[11px] font-semibold text-emerald-700">
                      ✓ Đã gửi yêu cầu tra soát ({order.orderCode})
                    </span>
                  ) : (
                    <>
                      <span className="text-[11px] text-zinc-500">
                        Sai số tiền hoặc thiếu đơn khác?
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
      </div>

      {/* Báo thiếu đơn Sheet */}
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
