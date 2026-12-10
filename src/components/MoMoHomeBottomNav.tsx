import React from 'react';
import { Percent, QrCode, Clock, User } from 'lucide-react';

interface MoMoHomeBottomNavProps {
  onOpenHome: () => void;
  onOpenHub: () => void;
  onOpenReceipt: () => void;
  onOpenHistory: () => void;
  pendingCount: number;
}

export const MoMoHomeBottomNav: React.FC<MoMoHomeBottomNavProps> = ({
  onOpenHome,
  onOpenHub,
  onOpenReceipt,
  onOpenHistory,
  pendingCount,
}) => {
  return (
    <nav className="relative shrink-0 bg-white border-t border-zinc-200/80 px-2 pt-1.5 pb-1.5 safe-bottom z-20">
      <div className="grid grid-cols-5 items-end">
        {/* Tab 1: MoMo (Active) */}
        <button
          type="button"
          onClick={onOpenHome}
          className="flex flex-col items-center justify-center py-0.5 text-momo-500"
        >
          <div className="w-6 h-6 rounded-md bg-momo-500 text-white font-extrabold text-[8px] leading-none flex flex-col items-center justify-center">
            <span>mo</span>
            <span>mo</span>
          </div>
          <span className="text-[10px] font-bold mt-1">MoMo</span>
        </button>

        {/* Tab 2: Ưu đãi -> HTMS Hub */}
        <button
          type="button"
          onClick={onOpenHub}
          className="flex flex-col items-center justify-center py-0.5 text-zinc-500 hover:text-zinc-800"
        >
          <Percent className="w-5 h-5" />
          <span className="text-[10px] font-medium mt-1">Ưu đãi</span>
        </button>

        {/* Tab 3: Center Elevated QR ngân hàng */}
        <button
          type="button"
          onClick={onOpenReceipt}
          className="flex flex-col items-center justify-end -mt-5"
        >
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-momo-500 to-momo-600 text-white flex items-center justify-center shadow-lg shadow-momo-500/35 border-[3px] border-white">
            <QrCode className="w-5 h-5" />
          </div>
          <span className="mt-0.5 px-1.5 py-0.5 rounded-full bg-momo-500 text-white text-[9px] font-bold whitespace-nowrap">
            QR ngân hàng
          </span>
        </button>

        {/* Tab 4: Giao dịch -> Receipt Screen (Flow 1) */}
        <button
          type="button"
          onClick={onOpenReceipt}
          className="flex flex-col items-center justify-center py-0.5 text-zinc-500 hover:text-zinc-800"
        >
          <Clock className="w-5 h-5" />
          <span className="text-[10px] font-medium mt-1">Giao dịch</span>
        </button>

        {/* Tab 5: Tôi -> History Screen */}
        <button
          type="button"
          onClick={onOpenHistory}
          className="relative flex flex-col items-center justify-center py-0.5 text-zinc-500 hover:text-zinc-800"
        >
          <div className="relative">
            <User className="w-5 h-5" />
            {pendingCount > 0 && (
              <span className="absolute -top-1 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-momo-600 text-white text-[9px] font-bold flex items-center justify-center">
                {pendingCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium mt-1">Tôi</span>
        </button>
      </div>
    </nav>
  );
};
