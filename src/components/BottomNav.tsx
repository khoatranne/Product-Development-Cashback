import React from 'react';
import { Sparkles, Clock, Info } from 'lucide-react';
import { Screen } from '../types';

interface BottomNavProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
  pendingCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentScreen,
  onNavigate,
  pendingCount,
}) => {
  const items: {
    id: Screen;
    label: string;
    icon: React.FC<{ className?: string }>;
    badge?: number;
  }[] = [
    { id: 'hub', label: 'HTMS', icon: Sparkles },
    { id: 'history', label: 'Lịch sử', icon: Clock, badge: pendingCount },
    { id: 'htms-info', label: 'Thông tin', icon: Info },
  ];

  return (
    <div className="pointer-events-none absolute bottom-3 left-0 right-0 flex justify-center px-3 z-10 safe-bottom">
      <nav className="pointer-events-auto bg-white/95 backdrop-blur-md rounded-full border border-zinc-200/90 shadow-[0_8px_28px_rgba(0,0,0,0.12)] px-2 py-1.5 flex items-center gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = currentScreen === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`relative flex items-center justify-center gap-1.5 px-4 py-2 rounded-full whitespace-nowrap transition active:scale-95 ${
                active
                  ? 'bg-momo-600 text-white font-semibold shadow-sm'
                  : 'text-zinc-700 hover:bg-zinc-100 font-medium'
              }`}
            >
              <div className="relative shrink-0">
                <Icon className="w-4 h-4" />
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`absolute -top-1.5 -right-2 min-w-[14px] h-[14px] px-1 rounded-full text-[9px] font-semibold flex items-center justify-center ${
                      active
                        ? 'bg-white text-momo-600'
                        : 'bg-momo-600 text-white'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[12.5px] whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
