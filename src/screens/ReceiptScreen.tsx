import React from 'react';
import {
  CheckCircle2,
  Pin,
  ChevronRight,
  Wallet,
  ShieldCheck,
  Sparkles,
  ArrowLeft,
} from 'lucide-react';

interface ReceiptScreenProps {
  isPinned: boolean;
  hasTuiThanTai: boolean;
  onPinAndOpenHub: () => void;
  onJumpToHub: () => void;
  onBackHome: () => void;
}

export const ReceiptScreen: React.FC<ReceiptScreenProps> = ({
  isPinned,
  hasTuiThanTai,
  onPinAndOpenHub,
  onJumpToHub,
  onBackHome,
}) => {
  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-[#F5F6F8] pb-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-momo-600 via-momo-600 to-momo-500 text-white pt-3 pb-14 px-4 rounded-b-[28px] shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-[12px] font-semibold bg-white/15 hover:bg-white/20 px-2.5 py-1 rounded-full active:scale-95 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>MoMo Home</span>
          </button>

          <button
            type="button"
            onClick={onJumpToHub}
            className="text-[12px] font-semibold text-white/90 hover:text-white underline underline-offset-2"
          >
            Mở HTMS Hub →
          </button>
        </div>

        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-emerald-400/20 border border-emerald-300/40 flex items-center justify-center mb-2.5">
            <CheckCircle2 className="w-7 h-7 text-emerald-300" />
          </div>
          <p className="text-[13px] font-medium text-white/85">
            Giao dịch thành công
          </p>
          <p className="text-[28px] font-extrabold tracking-tight mt-0.5">
            -1.294.208đ
          </p>
          <p className="text-[12px] text-white/80 mt-1">
            Thanh toán đơn hàng <strong className="text-white">Shopee</strong>
          </p>
        </div>
      </div>

      {/* Contextual Entry Card (0 Blocking Popups) */}
      <div className="px-4 -mt-8">
        <button
          type="button"
          onClick={onPinAndOpenHub}
          className="w-full text-left bg-white rounded-2xl p-4 shadow-[0_8px_24px_rgba(165,0,100,0.12)] border border-momo-200/80 hover:border-momo-400 active:scale-[0.99] transition group"
        >
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-momo-600 to-momo-500 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Pin className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-momo-50 text-momo-700 text-[10px] font-bold mb-1">
                <Sparkles className="w-3 h-3" />
                <span>Hoàn Tiền Mua Sắm (HTMS)</span>
              </div>
              <p className="text-[14px] font-bold text-zinc-900 leading-snug">
                Nhận hoàn tiền cho đơn sau? Ghim HTMS ra màn hình chính
              </p>
              <p className="text-[12px] text-zinc-500 mt-1">
                {isPinned
                  ? 'Đã ghim lối tắt HTMS ra Trang chủ • Chạm để mở Hub'
                  : hasTuiThanTai
                  ? '1 chạm để ghim — đơn sau tự động hoàn về Túi Thần Tài'
                  : '1 chạm để ghim — đơn sau tự động hoàn về Ví MoMo'}
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-momo-600 shrink-0 mt-1 group-hover:translate-x-0.5 transition" />
          </div>
        </button>
      </div>

      {/* Receipt Metadata Card */}
      <div className="px-4 mt-3.5">
        <div className="bg-white rounded-2xl p-4 border border-zinc-200/70 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-[12px]">
            <span className="text-zinc-500">Trạng thái</span>
            <span className="font-semibold text-emerald-600">Thành công</span>
          </div>
          <div className="h-px bg-zinc-100" />
          <div className="flex items-center justify-between text-[12px]">
            <span className="text-zinc-500">Nguồn tiền</span>
            <span className="font-semibold text-zinc-800 inline-flex items-center gap-1.5">
              <Wallet className="w-3.5 h-3.5 text-momo-600" />
              Ví MoMo
            </span>
          </div>
          <div className="h-px bg-zinc-100" />
          <div className="flex items-center justify-between text-[12px]">
            <span className="text-zinc-500">Dịch vụ</span>
            <span className="font-semibold text-zinc-800">
              Shopee — Mua sắm online
            </span>
          </div>
          <div className="h-px bg-zinc-100" />
          <div className="flex items-center justify-between text-[12px]">
            <span className="text-zinc-500">Mã giao dịch</span>
            <span className="font-mono text-[11px] font-semibold text-zinc-700">
              MM6942081722
            </span>
          </div>
          <div className="h-px bg-zinc-100" />
          <div className="flex items-center justify-between text-[12px]">
            <span className="text-zinc-500">Thời gian</span>
            <span className="font-medium text-zinc-700">Hôm nay • 22:19</span>
          </div>
        </div>
      </div>

      {/* Security footer */}
      <div className="px-4 mt-4 flex items-center justify-center gap-1.5 text-[11px] text-zinc-400">
        <ShieldCheck className="w-3.5 h-3.5" />
        <span>Giao dịch được bảo mật chuẩn PCI DSS bởi MoMo</span>
      </div>
    </div>
  );
};
