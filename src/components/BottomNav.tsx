import React from 'react';
import { Home, Sparkles, Clock, Info } from 'lucide-react';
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
    { id: 'home', label: 'MoMo', icon: Home },
    { id: 'hub', label: 'HTMS', icon: Sparkles },
    { id: 'history', label: 'Lịch sử', icon: Clock, badge: pendingCount },
    { id: 'htms-info', label: 'Thông tin', icon: Info },
  ];

  return (
    <div className="pointer-events-none absolute bottom-2.5 left-0 right-0 flex justify-center px-3 z-20 safe-bottom">
      <nav className="pointer-events-auto bg-white/95 backdrop-blur-md rounded-full border border-zinc-200/90 shadow-[0_6px_22px_rgba(0,0,0,0.1)] px-1.5 py-1 flex items-center gap-0.5">
        {items.map((item) => {
          const Icon = item.icon;
          const active = currentScreen === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`relative flex items-center justify-center gap-1 px-3 py-1.5 rounded-full transition active:scale-95 ${
                active
                  ? 'bg-momo-600 text-white font-medium shadow-xs'
                  : 'text-zinc-600 hover:bg-zinc-100 font-normal'
              }`}
            >
              <div className="relative">
                <Icon className="w-3.5 h-3.5" />
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`absolute -top-1.5 -right-2 min-w-[13px] h-[13px] px-1 rounded-full text-[8.5px] font-medium flex items-center justify-center ${
                      active
                        ? 'bg-white text-momo-600'
                        : 'bg-momo-600 text-white'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[11.5px]">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
