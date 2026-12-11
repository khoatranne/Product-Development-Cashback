import React from 'react';
import { ArrowLeft, Pin, Sparkles, ShoppingBag, ArrowRight } from 'lucide-react';
import { MISSED_ECOMMERCE_SPEND, formatVnd } from '../data/mockData';

interface SpendingInsightSheetProps {
  open: boolean;
  isPinned: boolean;
  hasTuiThanTai: boolean;
  onClose: () => void;
  onPinAndOpenHub: () => void;
  onOpenHub: () => void;
  onOpenHistory: () => void;
}

export const SpendingInsightSheet: React.FC<SpendingInsightSheetProps> = ({
  open,
  isPinned,
  hasTuiThanTai,
  onClose,
  onPinAndOpenHub,
  onOpenHub,
  onOpenHistory,
}) => {
  if (!open) return null;

  const payoutDestination = hasTuiThanTai ? 'Túi Thần Tài' : 'Ví MoMo';

  return (
    <div className="absolute inset-0 z-30 bg-[#F5F6F8] flex flex-col animate-fadeIn">
      {/* Header */}
      <div className="shrink-0 bg-white border-b border-zinc-200/80 px-3.5 py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onClose}
            aria-label="Quay lại MoMo Home"
            className="w-8 h-8 rounded-full hover:bg-zinc-100 flex items-center justify-center text-zinc-700 shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h2 className="text-[14px] font-extrabold text-zinc-900 truncate">
            Quản lý chi tiêu • Tháng này
          </h2>
        </div>

        <span className="px-2.5 py-0.5 rounded-full bg-momo-50 text-momo-700 text-[10.5px] font-bold shrink-0">
          Mua sắm online
        </span>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3.5">
        {/* Missed-Cashback Hero Card */}
        <div className="bg-gradient-to-br from-momo-600 to-momo-500 text-white rounded-2xl p-4 shadow-sm space-y-3">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-[10.5px] font-bold">
            <Sparkles className="w-3 h-3" />
            <span>Phát hiện cơ hội hoàn tiền</span>
          </div>

          <div className="space-y-1">
            <p className="text-[12.5px] text-white/90 font-medium">
              Bạn đã chi{' '}
              <strong className="text-white">
                {formatVnd(MISSED_ECOMMERCE_SPEND.totalSpend)}
              </strong>{' '}
              mua sắm online tháng này
            </p>
            <p className="text-[19px] font-extrabold leading-tight">
              Ước tính có thể hoàn ~
              {formatVnd(MISSED_ECOMMERCE_SPEND.totalMissedCashback)}
            </p>
            <p className="text-[11.5px] text-white/85 leading-snug pt-0.5">
              Tự động hoàn vào {payoutDestination} khi gắn link trước khi đặt
              hàng.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              if (isPinned) {
                onOpenHub();
              } else {
                onPinAndOpenHub();
              }
            }}
            className="w-full bg-white text-momo-700 font-extrabold text-[12.5px] rounded-xl py-2.5 px-3 flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.99] transition"
          >
            {isPinned ? (
              <ShoppingBag className="w-4 h-4" />
            ) : (
              <Pin className="w-4 h-4" />
            )}
            <span>
              {isPinned
                ? 'Mở Hoàn Tiền Mua Sắm (Đã ghim) →'
                : 'Ghim HTMS ra Trang chủ & Mở ngay →'}
            </span>
          </button>
        </div>

        {/* Detected E-commerce Transactions Card */}
        <div className="bg-white rounded-2xl p-3.5 border border-zinc-200/80 shadow-sm space-y-3">
          <h3 className="text-[13px] font-extrabold text-zinc-900">
            Giao dịch mua sắm chưa bật HTMS (
            {MISSED_ECOMMERCE_SPEND.items.length})
          </h3>

          <div className="divide-y divide-zinc-100">
            {MISSED_ECOMMERCE_SPEND.items.map((item) => (
              <div
                key={item.id}
                className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-2.5"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className="w-9 h-9 rounded-xl text-white font-extrabold text-[11px] flex items-center justify-center shrink-0"
                    style={{ backgroundColor: item.brandColor }}
                  >
                    {item.storeName.slice(0, 1).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-bold text-zinc-900 truncate">
                      {item.storeName} • {item.dateLabel}
                    </p>
                    <p className="text-[11px] text-zinc-500 truncate">
                      {item.paymentMethod}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <p className="text-[12.5px] font-bold text-zinc-800">
                    -{formatVnd(item.amount)}
                  </p>
                  <span className="inline-block mt-0.5 px-1.5 py-0.5 rounded-md bg-amber-50 border border-amber-200/80 text-amber-800 text-[10px] font-bold">
                    Ước tính ~{formatVnd(item.missedCashback)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-zinc-600 bg-zinc-50 border border-zinc-200/70 rounded-xl px-3 py-2 leading-snug">
            Dù thanh toán bằng Ví Trả Sau, chuyển khoản hay COD, chỉ cần gắn
            link trước khi đặt là vẫn nhận tiền mặt về MoMo.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenHistory();
          }}
          className="w-full py-2.5 px-3 rounded-xl bg-white border border-zinc-200/80 text-momo-600 text-[12px] font-bold flex items-center justify-center gap-1 hover:bg-momo-50/40 active:scale-[0.99] transition"
        >
          <span>Xem lịch sử hoàn tiền đã nhận</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
