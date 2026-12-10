import React from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { StoreItem } from '../types';
import { formatVnd } from '../data/mockData';

interface BrandCheckoutScreenProps {
  store: StoreItem;
  onCheckout: () => void;
  onBackToHub: () => void;
}

export const BrandCheckoutScreen: React.FC<BrandCheckoutScreenProps> = ({
  store,
  onCheckout,
  onBackToHub,
}) => {
  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F5F6F8]">
      {/* Brand Top Header */}
      <div
        className="text-white pt-3 pb-4 px-4 flex items-center justify-between shrink-0"
        style={{ backgroundColor: store.brandColor }}
      >
        <button
          type="button"
          onClick={onBackToHub}
          className="inline-flex items-center gap-1 text-[12px] font-semibold bg-black/20 px-2.5 py-1.5 rounded-full active:scale-95 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Về MoMo</span>
        </button>
        <span className="text-[13px] font-bold">{store.name} Store</span>
        <span className="w-16" />
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3.5">
        {/* Active Cashback Ribbon */}
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 flex items-start gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-[13px] font-bold text-emerald-900">
              Đã kích hoạt hoàn tiền MoMo ({store.cashbackRate})
            </p>
            <p className="text-[11px] text-emerald-800 mt-0.5">
              Phiên mua sắm tại {store.name} đang được ghi nhận tự động.
            </p>
          </div>
        </div>

        {/* Simulated Checkout Item */}
        <div className="bg-white rounded-2xl p-4 border border-zinc-200/80 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-3">
            Giỏ hàng thanh toán
          </p>

          <div className="flex items-start gap-3">
            <div
              className="w-14 h-14 rounded-2xl text-white font-extrabold text-[13px] flex items-center justify-center shrink-0"
              style={{ backgroundColor: store.brandColor }}
            >
              {store.shortLabel}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-bold text-zinc-900 leading-snug">
                {store.sampleProduct}
              </p>
              <p className="text-[11px] text-zinc-500 mt-0.5">Số lượng: 1</p>
              <p className="text-[15px] font-extrabold text-zinc-900 mt-1.5">
                {formatVnd(store.samplePrice)}
              </p>
            </div>
          </div>

          <div className="h-px bg-zinc-100 my-3.5" />

          <div className="space-y-2 text-[12px]">
            <div className="flex items-center justify-between">
              <span className="text-zinc-500">Tạm tính</span>
              <span className="font-semibold text-zinc-800">
                {formatVnd(store.samplePrice)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-500">Hoàn tiền MoMo dự kiến</span>
              <span className="font-bold text-momo-600">
                +{formatVnd(store.sampleCashback)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-zinc-500 px-1">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>
            Đơn hàng sẽ xuất hiện ở mục Lịch sử hoàn tiền ngay sau khi thanh toán.
          </span>
        </div>
      </div>

      {/* Bottom Checkout Bar */}
      <div className="shrink-0 bg-white border-t border-zinc-200 p-4 safe-bottom">
        <button
          type="button"
          onClick={onCheckout}
          className="w-full py-3.5 rounded-xl text-white font-bold text-[14px] flex items-center justify-center gap-2 shadow-md active:scale-[0.99] transition"
          style={{ backgroundColor: store.brandColor }}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Thanh toán / Checkout ({formatVnd(store.samplePrice)})</span>
        </button>
      </div>
    </div>
  );
};
