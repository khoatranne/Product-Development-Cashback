import React from 'react';
import { X, Link2, MessageCircle, Send } from 'lucide-react';

interface ShareSheetProps {
  open: boolean;
  onClose: () => void;
  onSelectMoMo: () => void;
  onCopyLink: () => void;
  productTitle: string;
  productUrl: string;
}

export const ShareSheet: React.FC<ShareSheetProps> = ({
  open,
  onClose,
  onSelectMoMo,
  onCopyLink,
  productTitle,
  productUrl,
}) => {
  if (!open) return null;

  return (
    <div
      className="absolute inset-0 z-40 bg-black/45 backdrop-blur-[1px] flex flex-col justify-end animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-zinc-100 rounded-t-[26px] pt-2.5 pb-6 px-4 shadow-2xl animate-slideUp safe-bottom"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 bg-zinc-300 rounded-full mx-auto mb-3" />

        {/* Link preview */}
        <div className="bg-white rounded-2xl p-3 flex items-center justify-between gap-3 border border-zinc-200/70 mb-4">
          <div className="min-w-0">
            <p className="text-[12px] font-bold text-zinc-900 truncate">
              {productTitle}
            </p>
            <p className="text-[11px] text-zinc-500 truncate">{productUrl}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng chia sẻ"
            className="w-7 h-7 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-500 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-2.5 px-1">
          Chia sẻ qua ứng dụng
        </p>

        {/* Share targets */}
        <div className="grid grid-cols-4 gap-2 mb-4">
          <button
            type="button"
            onClick={onSelectMoMo}
            className="flex flex-col items-center gap-1.5 group active:scale-95 transition"
          >
            <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-momo-600 to-momo-500 text-white flex flex-col items-center justify-center shadow-md shadow-momo-500/30 ring-2 ring-momo-200">
              <span className="text-[12px] font-extrabold leading-none">
                MoMo
              </span>
              <span className="text-[9px] font-semibold opacity-90 mt-0.5">
                HTMS
              </span>
              <span className="absolute -top-1.5 -right-1.5 px-1.5 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-bold shadow">
                Hoàn tiền
              </span>
            </div>
            <span className="text-[11px] font-bold text-momo-700 text-center leading-tight">
              MoMo HTMS
            </span>
          </button>

          <button
            type="button"
            onClick={onCopyLink}
            className="flex flex-col items-center gap-1.5 active:scale-95 transition"
          >
            <div className="w-14 h-14 rounded-2xl bg-white border border-zinc-200 text-zinc-700 flex items-center justify-center shadow-sm">
              <Link2 className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-medium text-zinc-700 text-center leading-tight">
              Sao chép liên kết
            </span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="flex flex-col items-center gap-1.5 opacity-75"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#0068FF] text-white flex items-center justify-center shadow-sm">
              <MessageCircle className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-medium text-zinc-700 text-center leading-tight">
              Zalo
            </span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="flex flex-col items-center gap-1.5 opacity-75"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-500 to-fuchsia-500 text-white flex items-center justify-center shadow-sm">
              <Send className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-medium text-zinc-700 text-center leading-tight">
              Messenger
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 rounded-2xl bg-white text-zinc-700 font-semibold text-[13px] border border-zinc-200/80"
        >
          Hủy
        </button>
      </div>
    </div>
  );
};
