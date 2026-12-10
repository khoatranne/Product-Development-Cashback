import React from 'react';
import { X, BellRing } from 'lucide-react';
import { PushNotification, Screen } from '../types';

interface PushNotificationBannerProps {
  notification: PushNotification | null;
  onDismiss: () => void;
  onTap: (targetScreen?: Screen) => void;
}

export const PushNotificationBanner: React.FC<PushNotificationBannerProps> = ({
  notification,
  onDismiss,
  onTap,
}) => {
  if (!notification) return null;

  return (
    <div className="absolute top-2.5 left-3 right-3 z-40 animate-slideDown">
      <div
        role="button"
        tabIndex={0}
        onClick={() => onTap(notification.targetScreen)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onTap(notification.targetScreen);
        }}
        className="w-full text-left bg-white/95 backdrop-blur-xl border border-zinc-200/80 shadow-[0_12px_32px_rgba(0,0,0,0.16)] rounded-2xl p-3 flex items-start gap-2.5 cursor-pointer active:scale-[0.99] transition"
      >
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-extrabold text-white text-[11px] shadow-sm ${
            notification.tone === 'success'
              ? 'bg-gradient-to-br from-momo-600 to-momo-500'
              : 'bg-momo-600'
          }`}
        >
          {notification.tone === 'success' ? (
            'MoMo'
          ) : (
            <BellRing className="w-4 h-4" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[12px] font-bold text-zinc-900 truncate">
              {notification.title}
            </p>
            <span className="text-[10px] text-zinc-400 shrink-0">
              {notification.timeLabel}
            </span>
          </div>
          <p className="text-[12px] text-zinc-700 leading-snug mt-0.5">
            {notification.body}
          </p>
          {notification.targetScreen === 'history' && (
            <p className="text-[11px] font-semibold text-momo-600 mt-1">
              Chạm để xem Lịch sử hoàn tiền →
            </p>
          )}
        </div>

        <button
          type="button"
          aria-label="Đóng thông báo"
          onClick={(e) => {
            e.stopPropagation();
            onDismiss();
          }}
          className="p-1 text-zinc-400 hover:text-zinc-600 rounded-full shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
