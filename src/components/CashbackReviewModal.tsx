import React from 'react';
import { Clock3, Sparkles, X } from 'lucide-react';
import { CashbackOrder } from '../types';
import { formatVnd } from '../data/mockData';

interface CashbackReviewModalProps {
  order: CashbackOrder | null;
  onClose: () => void;
  onViewHistory: () => void;
}

export const CashbackReviewModal: React.FC<CashbackReviewModalProps> = ({
  order,
  onClose,
  onViewHistory,
}) => {
  if (!order) return null;

  return (
    <div
      className="absolute inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[340px] bg-white rounded-3xl p-5 shadow-2xl border border-zinc-100 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="w-11 h-11 rounded-2xl bg-[#FFF0F6] border border-[#F8BBD0] flex items-center justify-center shrink-0">
            <Clock3 className="w-5 h-5 text-[#A50064]" />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="w-7 h-7 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-600 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Title & Message */}
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[10.5px] font-semibold">
            <Sparkles className="w-3 h-3" />
            <span>Đang đối soát • Tối đa 48H</span>
          </div>
          <h3 className="text-[17px] font-semibold text-zinc-900 leading-snug">
            Tiền hoàn đang được xem xét
          </h3>
          <p className="text-[12.5px] text-zinc-600 leading-relaxed">
            Khoản hoàn dự kiến{' '}
            <span className="font-semibold text-[#A50064]">
              {formatVnd(order.cashbackAmount)}
            </span>{' '}
            từ đơn mua{' '}
            <span className="font-medium text-zinc-900">
              {order.productName}
            </span>{' '}
            đang được hệ thống đối soát với Shopee.
          </p>
        </div>

        {/* Order Card */}
        <div className="rounded-2xl bg-[#F7F8FA] border border-zinc-200/80 p-3 flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#EE4D2D] text-white font-bold text-[15px] flex items-center justify-center shrink-0">
            S
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[12px] font-semibold text-zinc-900 truncate">
              {order.productName}
            </p>
            <div className="mt-0.5 flex items-center gap-2 text-[11px] text-zinc-500">
              <span>Giá: {formatVnd(order.orderAmount)}</span>
              <span>•</span>
              <span className="font-mono">{order.orderCode}</span>
            </div>
          </div>
          <div className="text-right shrink-0">
            <span className="text-[12.5px] font-semibold text-[#A50064]">
              +{formatVnd(order.cashbackAmount)}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2 pt-1">
          <button
            type="button"
            onClick={onViewHistory}
            className="w-full py-2.5 rounded-full bg-[#A50064] hover:bg-[#810041] text-white text-[13px] font-semibold shadow-sm active:scale-[0.98] transition"
          >
            Xem lịch sử hoàn
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-[12.5px] font-medium transition"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
