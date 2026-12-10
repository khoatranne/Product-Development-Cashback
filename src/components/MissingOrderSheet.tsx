import React, { useState, useEffect } from 'react';
import { X, AlertCircle, CheckCircle2 } from 'lucide-react';
import { CashbackOrder } from '../types';

interface MissingOrderSheetProps {
  order: CashbackOrder | null;
  onClose: () => void;
  onSubmitReport: (orderId: string, submittedCode: string) => void;
}

export const MissingOrderSheet: React.FC<MissingOrderSheetProps> = ({
  order,
  onClose,
  onSubmitReport,
}) => {
  const [codeInput, setCodeInput] = useState('');

  useEffect(() => {
    if (order) {
      setCodeInput(order.orderCode);
    }
  }, [order]);

  if (!order) return null;

  return (
    <div
      className="absolute inset-0 z-40 bg-black/45 backdrop-blur-[1px] flex flex-col justify-end animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-t-[26px] p-5 shadow-2xl animate-slideUp safe-bottom"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
              <AlertCircle className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-[15px] font-bold text-zinc-900">
                Báo thiếu đơn / Tra soát
              </h3>
              <p className="text-[11px] text-zinc-500">
                {order.storeName} • {order.productName}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <label className="block text-[12px] font-semibold text-zinc-700 mb-1.5">
          Mã đơn hàng trên {order.storeName}
        </label>
        <input
          type="text"
          value={codeInput}
          onChange={(e) => setCodeInput(e.target.value)}
          placeholder="Ví dụ: 241209SP8812"
          className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-[13px] font-medium text-zinc-900 focus:outline-none focus:border-momo-500 mb-3"
        />

        <div className="rounded-xl bg-zinc-50 border border-zinc-200/70 p-3 text-[11px] text-zinc-600 leading-relaxed mb-4">
          MoMo sẽ kiểm tra lại phiên kích hoạt link với {order.storeName} trong{' '}
          <strong className="text-zinc-800">24–48 giờ làm việc</strong> và gửi
          thông báo kết quả cho bạn.
        </div>

        <button
          type="button"
          onClick={() => onSubmitReport(order.id, codeInput.trim() || order.orderCode)}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-momo-600 to-momo-500 text-white font-bold text-[13px] flex items-center justify-center gap-1.5 shadow-md shadow-momo-500/20 active:scale-[0.99] transition"
        >
          <CheckCircle2 className="w-4 h-4" />
          Gửi yêu cầu tra soát
        </button>
      </div>
    </div>
  );
};
