import React from 'react';
import { Home, Sparkles, Clock } from 'lucide-react';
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
    { id: 'hub', label: 'HTMS Hub', icon: Sparkles },
    { id: 'history', label: 'Lịch sử', icon: Clock, badge: pendingCount },
  ];

  return (
    <nav className="shrink-0 bg-white border-t border-zinc-200/80 px-3 pt-1.5 pb-2 safe-bottom z-20">
      <div className="grid grid-cols-3 gap-1.5">
        {items.map((item) => {
          const Icon = item.icon;
          const active = currentScreen === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`relative flex items-center justify-center gap-1.5 py-2 rounded-xl transition ${
                active
                  ? 'bg-momo-50 text-momo-700 font-bold'
                  : 'text-zinc-500 hover:text-zinc-800 font-medium'
              }`}
            >
              <div className="relative">
                <Icon className="w-4 h-4" />
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[15px] h-[15px] px-1 rounded-full bg-momo-600 text-white text-[9px] font-bold flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[12px]">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
