import React, { useEffect, useState } from 'react';
import {
  X,
  Link2,
  Download,
  MoreHorizontal,
  Bell,
  ChevronRight,
  Copy,
  Share2,
  Send,
  Phone,
  MessageSquare,
} from 'lucide-react';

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
  const [step, setStep] = useState<'shopee' | 'os'>('shopee');

  useEffect(() => {
    if (open) {
      setStep('shopee');
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="absolute inset-0 z-40 bg-black/50 flex flex-col justify-end animate-fadeIn"
      onClick={onClose}
    >
      {step === 'shopee' ? (
        /* Step 1: Shopee's own "Share with Friends and Family" sheet */
        <div
          className="bg-white rounded-t-2xl pt-3 pb-6 shadow-2xl animate-slideUp safe-bottom"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="relative px-4 pb-3 flex items-center justify-center">
            <h3 className="text-[15.5px] font-semibold text-zinc-900">
              Share with Friends and Family
            </h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close share sheet"
              className="absolute right-3.5 top-0 w-7 h-7 flex items-center justify-center text-zinc-500 hover:text-zinc-800"
            >
              <X className="w-5 h-5" strokeWidth={1.8} />
            </button>
          </div>

          {/* Shopee Affiliate Banner */}
          <div className="bg-[#FDF8EC] px-4 py-2.5 flex items-center justify-between gap-2.5 border-y border-amber-100/80 mb-5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-6 h-6 rounded-full bg-[#FF9500] text-white flex items-center justify-center shrink-0">
                <Bell className="w-3.5 h-3.5 fill-white" />
              </div>
              <p className="text-[12px] text-zinc-800 leading-snug">
                Join Shopee Affiliate to{' '}
                <span className="text-[#EE4D2D] font-medium">Earn Bonus</span> by
                Simply Sharing!
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-zinc-400 shrink-0" />
          </div>

          {/* Row 1: Messenger, Messages (Zalo), WhatsApp, Facebook */}
          <div className="grid grid-cols-4 gap-y-5 px-3 mb-2">
            <button
              type="button"
              onClick={onClose}
              className="flex flex-col items-center gap-1.5 active:scale-95 transition"
            >
              <div className="w-12 h-12 rounded-full bg-white border border-zinc-200 flex items-center justify-center shadow-xs">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#0084FF] via-[#A033FF] to-[#FF5280] flex items-center justify-center text-white">
                  <Send className="w-4 h-4" />
                </div>
              </div>
              <span className="text-[11px] text-zinc-700 text-center">
                Messenger
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex flex-col items-center gap-1.5 active:scale-95 transition"
            >
              <div className="w-12 h-12 rounded-full bg-[#0068FF] text-white flex items-center justify-center shadow-xs">
                <span className="bg-white text-[#0068FF] text-[10px] font-extrabold px-1.5 py-0.5 rounded-full">
                  Zalo
                </span>
              </div>
              <span className="text-[11px] text-zinc-700 text-center">
                Messages
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex flex-col items-center gap-1.5 active:scale-95 transition"
            >
              <div className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xs">
                <Phone className="w-5 h-5 fill-white" />
              </div>
              <span className="text-[11px] text-zinc-700 text-center">
                WhatsApp
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex flex-col items-center gap-1.5 active:scale-95 transition"
            >
              <div className="w-12 h-12 rounded-full bg-[#1877F2] text-white flex items-center justify-center font-extrabold text-[22px] leading-none shadow-xs">
                f
              </div>
              <span className="text-[11px] text-zinc-700 text-center">
                Facebook
              </span>
            </button>

            {/* Row 2: Copy Link, Save Image, More (...) */}
            <button
              type="button"
              onClick={onCopyLink}
              className="flex flex-col items-center gap-1.5 active:scale-95 transition"
            >
              <div className="w-12 h-12 rounded-full bg-white border border-zinc-200 text-zinc-700 flex items-center justify-center">
                <Link2 className="w-5 h-5" strokeWidth={1.8} />
              </div>
              <span className="text-[11px] text-zinc-700 text-center">
                Copy Link
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex flex-col items-center gap-1.5 active:scale-95 transition"
            >
              <div className="w-12 h-12 rounded-full bg-white border border-zinc-200 text-zinc-700 flex items-center justify-center">
                <Download className="w-5 h-5" strokeWidth={1.8} />
              </div>
              <span className="text-[11px] text-zinc-700 text-center">
                Save Image
              </span>
            </button>

            <button
              type="button"
              onClick={() => setStep('os')}
              className="flex flex-col items-center gap-1.5 active:scale-95 transition"
            >
              <div className="w-12 h-12 rounded-full bg-white border border-zinc-200 text-zinc-700 flex items-center justify-center ring-2 ring-momo-200">
                <MoreHorizontal className="w-5 h-5" strokeWidth={2} />
              </div>
              <span className="text-[11px] font-semibold text-zinc-900 text-center">
                More
              </span>
            </button>
          </div>
        </div>
      ) : (
        /* Step 2: OS-level "Sharing text" Share Sheet (where MoMo HTMS appears) */
        <div
          className="bg-[#1C1C1E] text-white rounded-t-[26px] pt-4 pb-6 px-4 shadow-2xl animate-slideUp safe-bottom"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[17px] font-semibold tracking-tight">
              Sharing text
            </h3>
            <button
              type="button"
              onClick={() => setStep('shopee')}
              className="text-[12px] text-zinc-400 hover:text-white"
            >
              Quay lại
            </button>
          </div>

          {/* Text Preview Card */}
          <div className="bg-[#2C2C2E] rounded-2xl p-2.5 flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-xl bg-white text-zinc-600 flex flex-col items-center justify-center gap-1 shrink-0 p-2">
              <span className="w-full h-0.5 bg-zinc-400 rounded" />
              <span className="w-full h-0.5 bg-zinc-400 rounded" />
              <span className="w-3/4 h-0.5 bg-zinc-400 rounded self-start" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[12px] text-zinc-200 line-clamp-2 leading-snug">
                Cơ hội sở hữu {productTitle} ({productUrl})
              </p>
            </div>
            <button
              type="button"
              onClick={onCopyLink}
              aria-label="Copy text"
              className="w-9 h-9 rounded-xl flex items-center justify-center text-zinc-300 hover:bg-white/10 shrink-0"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>

          <div className="border-t border-white/10 pt-3.5 pb-4">
            {/* Direct Share Contacts Row */}
            <div className="grid grid-cols-4 gap-2">
              {[
                { name: 'TR1-313 | AllStep', bg: 'bg-[#6D2842]', initials: '👥', badge: 'WA' },
                { name: 'Đỗ John', bg: 'bg-amber-500', initials: 'DJ', badge: 'MS' },
                { name: '[RE:ACT] Top 20', bg: 'bg-[#1D5B3A]', initials: '📢', badge: 'WA' },
                { name: 'Nguyen Nguyen', bg: 'bg-sky-400', initials: 'NN', badge: 'MS' },
              ].map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={onClose}
                  className="flex flex-col items-center gap-1.5 opacity-85"
                >
                  <div className="relative">
                    <div
                      className={`w-11 h-11 rounded-full ${c.bg} text-white flex items-center justify-center text-[13px] font-bold`}
                    >
                      {c.initials}
                    </div>
                    <span
                      className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border border-[#1C1C1E] flex items-center justify-center text-[7px] font-extrabold text-white ${
                        c.badge === 'WA' ? 'bg-[#25D366]' : 'bg-[#0084FF]'
                      }`}
                    >
                      {c.badge === 'WA' ? 'W' : 'M'}
                    </span>
                  </div>
                  <span className="text-[10px] text-zinc-300 text-center leading-tight line-clamp-2">
                    {c.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* OS App Targets Row */}
          <div className="border-t border-white/10 pt-4">
            <div className="grid grid-cols-4 gap-2">
              {/* MoMo HTMS (only appears here in OS share sheet) */}
              <button
                type="button"
                onClick={onSelectMoMo}
                className="flex flex-col items-center gap-1.5 active:scale-95 transition"
              >
                <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-[#D82D8B] to-[#A50064] text-white flex flex-col items-center justify-center shadow-lg ring-2 ring-pink-400/60">
                  <span className="text-[11px] font-extrabold leading-none">
                    MoMo
                  </span>
                  <span className="text-[8px] font-semibold opacity-90 mt-0.5">
                    HTMS
                  </span>
                  <span className="absolute -top-1.5 -right-1.5 px-1.5 py-0.5 rounded-full bg-emerald-500 text-white text-[8px] font-bold shadow">
                    Hoàn tiền
                  </span>
                </div>
                <span className="text-[10.5px] font-bold text-pink-300 text-center leading-tight">
                  MoMo HTMS
                </span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="flex flex-col items-center gap-1.5 opacity-80"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#1A73E8] text-white flex items-center justify-center">
                  <Share2 className="w-5 h-5" />
                </div>
                <span className="text-[10.5px] text-zinc-300 text-center leading-tight">
                  Quick Share
                </span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="flex flex-col items-center gap-1.5 opacity-80"
              >
                <div className="w-12 h-12 rounded-2xl bg-white text-[#0D9488] flex items-center justify-center font-extrabold text-lg">
                  ✺
                </div>
                <span className="text-[10.5px] text-zinc-300 text-center leading-tight">
                  LocalSend
                </span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="flex flex-col items-center gap-1.5 opacity-80"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#25D366] text-white flex items-center justify-center">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <span className="text-[10.5px] text-zinc-300 text-center leading-tight">
                  WhatsApp
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
