import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { StoreItem } from '../types';

interface RedirectSplashProps {
  store: StoreItem | null;
}

export const RedirectSplash: React.FC<RedirectSplashProps> = ({ store }) => {
  if (!store) return null;

  return (
    <div className="absolute inset-0 z-40 bg-white flex flex-col items-center justify-center px-8 text-center animate-fadeIn">
      <div className="flex items-center justify-center gap-3 mb-6">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-momo-600 to-momo-500 text-white font-extrabold text-sm flex items-center justify-center shadow-lg shadow-momo-500/25">
          MoMo
        </div>
        <div className="flex items-center gap-1 text-momo-500 animate-pulse">
          <span className="w-1.5 h-1.5 rounded-full bg-momo-500" />
          <span className="w-1.5 h-1.5 rounded-full bg-momo-400" />
          <ArrowRight className="w-5 h-5" />
        </div>
        <div
          className="w-14 h-14 rounded-2xl text-white font-extrabold text-sm flex items-center justify-center shadow-lg"
          style={{ backgroundColor: store.brandColor }}
        >
          {store.shortLabel}
        </div>
      </div>

      <p className="text-[15px] font-bold text-zinc-900">
        Đang kích hoạt hoàn tiền...
      </p>
      <p className="text-[13px] font-semibold text-momo-600 mt-1">
        → Đang mở {store.name} ({store.cashbackRate})
      </p>

      <div className="w-full max-w-[240px] h-1.5 bg-zinc-100 rounded-full overflow-hidden mt-5">
        <div className="h-full bg-gradient-to-r from-momo-600 to-momo-500 rounded-full animate-progress1500" />
      </div>

      <div className="mt-6 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-medium border border-emerald-200/70">
        <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
        <span>Không cần thao tác thêm • Tự động ghi nhận đơn</span>
      </div>
    </div>
  );
};
