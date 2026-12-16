import React, { useState } from 'react';
import {
  AlertCircle,
  FastForward,
  ArrowLeft,
  Home,
  Search,
  Gift,
  PiggyBank,
} from 'lucide-react';
import { CashbackOrder } from '../types';
import { formatVnd } from '../data/mockData';
import { MissingOrderSheet } from '../components/MissingOrderSheet';

type HistoryFilter = 'all' | 'done' | 'pending' | 'fast48h';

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
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28">
        {/* Top Pink-to-White Wash + Header + Airy Summary Card */}
        <div className="bg-gradient-to-b from-[#FBD4E5] via-[#FFEFF5] to-[#F7F8FA] pb-3">
          <header className="px-3.5 pt-2.5 pb-2 flex items-center justify-between">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={onGoToHub}
                aria-label="Quay lại HTMS"
                className="w-8 h-8 rounded-full bg-white/85 hover:bg-white text-zinc-800 flex items-center justify-center shadow-xs active:scale-95 transition shrink-0"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={2} />
              </button>
              <h1 className="text-[15.5px] font-semibold tracking-tight text-[#1E1C1C] truncate">
                Lịch sử
              </h1>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {hasStage1 && (
                <button
                  type="button"
                  onClick={onFastForward48h}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#A50064] text-white text-[10.5px] font-medium shadow-xs active:scale-95 transition"
                >
                  <FastForward className="w-3 h-3" />
                  <span>48h</span>
                </button>
              )}
              <button
                type="button"
                onClick={onBackHome}
                aria-label="Về Trang chủ MoMo"
                className="w-8 h-8 rounded-full bg-white/85 border border-pink-200/60 text-zinc-700 flex items-center justify-center shadow-xs active:scale-95 transition"
              >
                <Home className="w-3.5 h-3.5" />
              </button>
            </div>
          </header>

          {/* Centerpiece Hero Summary Card (Mint-green gradient, left-aligned, calligraphy accent) */}
          <div className="px-3.5 mt-1.5">
            <div className="rounded-3xl bg-gradient-to-br from-[#ECFDF5] via-[#F0FDF9] to-[#E0F2FE] border border-emerald-100/90 shadow-[0_10px_28px_rgba(13,148,136,0.08)] overflow-hidden">
              <div className="px-5 pt-5 pb-4 flex flex-col items-start text-left">
                <div className="inline-flex items-center gap-1.5 text-[13px] font-medium text-zinc-700">
                  <span>Tổng</span>
                  <span className="font-signature text-[22px] font-normal text-[#0D9488] leading-none">
                    Tiền hoàn
                  </span>
                  <span>dự kiến</span>
                </div>

                <p className="mt-2 text-[38px] font-bold tracking-[-0.03em] text-[#1E1C1C] leading-none">
                  {formatVnd(expectedTotal)}
                </p>

                <div className="mt-3.5 flex items-center gap-2 flex-wrap">
                  <span className="px-3 py-1 rounded-full bg-white/85 border border-pink-200/70 text-[11px] font-medium text-[#A50064]">
                    Chờ duyệt: {formatVnd(pendingTotal)}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/85 border border-emerald-200/80 text-[11px] font-medium text-[#0D9488]">
                    Đã hoàn: {formatVnd(confirmedWalletTotal)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onGoToHub}
                className="w-full px-4 py-2.5 bg-white/75 border-t border-emerald-100/80 flex items-center justify-between text-[11.5px]"
              >
                <span className="inline-flex items-center gap-1.5 text-zinc-700">
                  <PiggyBank className="w-4 h-4 text-[#0D9488]" />
                  <span>
                    {hasTuiThanTai ? 'Túi Thần Tài đang bật' : 'Hoàn về Túi Thần Tài'}
                  </span>
                </span>
                <span className="font-semibold text-[#F43381]">
                  {hasTuiThanTai ? 'Chi tiết' : 'Thử ngay'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Search + Filter Pills + Minimal Order Cards */}
        <div className="px-3.5 mt-3 space-y-3">
          {/* Frosted Search */}
          <div className="bg-white/80 backdrop-blur-md rounded-full border border-zinc-200/80 px-3.5 py-1.5 flex items-center gap-2 shadow-2xs">
            <Search className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm mã đơn hoặc sản phẩm..."
              className="flex-1 min-w-0 bg-transparent text-[12px] text-zinc-800 placeholder:text-zinc-400 focus:outline-none"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {(
              [
                ['all', 'Tất cả'],
                ['done', 'Đã hoàn'],
                ['pending', 'Chờ duyệt'],
                ['fast48h', '48H'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`px-3.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap border transition ${
                  filter === key
                    ? 'bg-momo-600 border-momo-600 text-white shadow-xs'
                    : 'bg-white border-zinc-200 text-zinc-600'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Minimal 10k First-Order Promo Card */}
          {(filter === 'all' || filter === 'pending') && !searchQuery.trim() && (
            <button
              type="button"
              onClick={onGoToHub}
              className="w-full text-left bg-white/85 backdrop-blur-md rounded-2xl border border-zinc-200/70 shadow-2xs p-3.5 flex items-center justify-between gap-3 active:scale-[0.99] transition"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#FFEFF4] text-[#F43381] flex items-center justify-center shrink-0">
                  <Gift className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold text-zinc-900 truncate">
                    Thưởng đơn đầu tiên
                  </p>
                  <p className="text-[10.5px] text-zinc-500 mt-0.5">
                    Trước 30/12/2026
                  </p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[13.5px] font-semibold text-[#1E1C1C]">
                  +10.000đ
                </p>
                <span className="inline-block mt-0.5 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[9.5px] font-medium">
                  Chờ mua
                </span>
              </div>
            </button>
          )}

          {/* Minimal Order Cards */}
          {filteredOrders.map((order) => {
            const isStage1 = order.stage === 1;
            const isStage2 = order.stage === 2;
            const isStage3 = order.stage === 3;

            const statusBadge = isStage3
              ? { label: 'Đã hoàn', cls: 'bg-emerald-50 text-emerald-700' }
              : isStage2
                ? { label: 'Đã duyệt', cls: 'bg-sky-50 text-[#0B69C7]' }
                : { label: 'Đang xem xét', cls: 'bg-amber-50 text-amber-700' };

            return (
              <div
                key={order.id}
                className="bg-white/90 backdrop-blur-md rounded-2xl p-3.5 border border-zinc-200/70 shadow-2xs space-y-2.5 animate-fadeIn"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-9 h-9 rounded-xl text-white font-semibold text-[10.5px] flex items-center justify-center shrink-0"
                      style={{ backgroundColor: order.storeColor }}
                    >
                      {order.storeName.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-semibold text-zinc-900 truncate">
                        {order.productName}
                      </p>
                      <p className="text-[10.5px] text-zinc-500 mt-0.5">
                        {order.storeName} • {order.createdAtLabel}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-[13.5px] font-semibold text-[#A50064]">
                      +{formatVnd(order.cashbackAmount)}
                    </p>
                    <span
                      className={`inline-block mt-0.5 px-2 py-0.5 rounded-full text-[9.5px] font-medium ${statusBadge.cls}`}
                    >
                      {statusBadge.label}
                    </span>
                  </div>
                </div>

                {/* Ultra-clean 3-segment progress bar */}
                <div className="flex items-center gap-1">
                  <div
                    className={`h-1 flex-1 rounded-full ${
                      order.stage >= 1 ? 'bg-momo-600' : 'bg-zinc-200'
                    }`}
                  />
                  <div
                    className={`h-1 flex-1 rounded-full ${
                      order.stage >= 2 ? 'bg-momo-600' : 'bg-zinc-200'
                    }`}
                  />
                  <div
                    className={`h-1 flex-1 rounded-full ${
                      order.stage >= 3 ? 'bg-emerald-500' : 'bg-zinc-200'
                    }`}
                  />
                </div>

                {isStage1 && (
                  <div className="flex items-center justify-between text-[10.5px] text-zinc-500">
                    <span>
                      Đang đối soát 48H • Mã {order.orderCode}
                    </span>
                    <span className="font-medium text-zinc-700">
                      Đơn {formatVnd(order.orderAmount)}
                    </span>
                  </div>
                )}

                {isStage2 && (
                  <div className="flex items-center justify-between pt-0.5">
                    <span className="text-[10.5px] text-zinc-500">
                      Về {hasTuiThanTai ? 'Túi' : 'Ví'}:{' '}
                      {order.payoutDaysLeft ?? '30–60 ngày'}
                    </span>
                    {order.isReportedMissing ? (
                      <span className="text-[10.5px] font-medium text-emerald-700">
                        ✓ Đã tra soát
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setReportingOrder(order)}
                        className="inline-flex items-center gap-1 text-[10.5px] font-medium text-zinc-600 hover:text-zinc-900"
                      >
                        <AlertCircle className="w-3 h-3 text-amber-500" />
                        <span>Báo thiếu đơn</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {filteredOrders.length === 0 && (
            <div className="bg-white rounded-2xl border border-zinc-200/70 p-6 text-center text-[12px] text-zinc-400">
              Chưa có đơn hàng nào
            </div>
          )}
        </div>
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
