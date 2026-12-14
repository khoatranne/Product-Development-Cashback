import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, Search, Zap, X } from 'lucide-react';
import { DIRECT_BRANDS, LINK_MARKETPLACES } from '../data/mockData';
import { StoreItem } from '../types';

interface BrandHighlightListProps {
  onSelectStore: (store: StoreItem) => void;
}

type CategoryKey = 'all' | 'ecommerce' | 'travel' | 'tech' | 'beauty' | 'fashion';

const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: 'all', label: 'Tất cả' },
  { key: 'ecommerce', label: 'Thương Mại Điện Tử' },
  { key: 'travel', label: 'Du Lịch - Đi Lại' },
  { key: 'tech', label: 'Điện Tử' },
  { key: 'fashion', label: 'Thời Trang' },
  { key: 'beauty', label: 'Làm Đẹp' },
];

function getBrandCategory(id: string): CategoryKey {
  if (
    ['agoda', 'traveloka', 'trip', 'booking', 'klook', 'vietnamairlines', 'vexere', 'vinwonders'].includes(id)
  ) {
    return 'travel';
  }
  if (
    ['fpt', 'apple', 'cellphones', 'samsung', 'lg', 'dyson', 'electrolux', 'nordvpn', 'udemy'].includes(id)
  ) {
    return 'tech';
  }
  if (['beautybox', 'pnj', 'dhc', 'thefaceshop', 'oliveyoung', 'rohto'].includes(id)) {
    return 'beauty';
  }
  if (['vascara', 'adidas', 'nike', 'hm', 'bitis', 'jockey'].includes(id)) {
    return 'fashion';
  }
  return 'ecommerce';
}

function getCardTheme(id: string): {
  bg: string;
  accent: string;
  badgeText: string;
  highlightTitle: string;
} {
  switch (id) {
    case 'shopee':
      return {
        bg: 'from-[#FFF4F0] via-white to-[#FFE4D9]',
        accent: '#EE4D2D',
        badgeText: 'Hoàn nhanh 48H',
        highlightTitle: 'Siêu Sale Điện Tử & Gaming',
      };
    case 'tiktok':
      return {
        bg: 'from-[#F8FAFC] via-white to-[#FFE4F0]',
        accent: '#111827',
        badgeText: 'Hoàn nhanh 48H',
        highlightTitle: 'Skincare & Mỹ phẩm chính hãng',
      };
    case 'lazada':
      return {
        bg: 'from-[#F2F4FF] via-white to-[#E2E7FF]',
        accent: '#0F146D',
        badgeText: 'Chia sẻ link',
        highlightTitle: 'Phụ kiện Tech & Văn phòng',
      };
    case 'tiki':
      return {
        bg: 'from-[#EFF8FF] via-white to-[#D9EEFF]',
        accent: '#1A94FF',
        badgeText: 'Giao nhanh 2H',
        highlightTitle: 'Bàn phím cơ & Đồ công nghệ',
      };
    case 'fpt':
      return {
        bg: 'from-[#FFF3F3] via-white to-[#FFE0E0]',
        accent: '#CB1C22',
        badgeText: 'Mở trực tiếp',
        highlightTitle: 'Sạc nhanh & Phụ kiện Anker',
      };
    case 'beautybox':
      return {
        bg: 'from-[#FDF2F8] via-white to-[#FCE7F3]',
        accent: '#BE185D',
        badgeText: 'Mở trực tiếp',
        highlightTitle: 'Dưỡng da Hàn Quốc chính hãng',
      };
    case 'vascara':
      return {
        bg: 'from-[#F9FAFB] via-white to-[#F3E8FF]',
        accent: '#1F2937',
        badgeText: 'Mở trực tiếp',
        highlightTitle: 'Túi xách & Thời trang nữ',
      };
    case 'apple':
      return {
        bg: 'from-[#F4F4F5] via-white to-[#E4E4E7]',
        accent: '#18181B',
        badgeText: 'Hoàn 48H',
        highlightTitle: 'AirPods 4 & Hệ sinh thái Apple',
      };
    case 'agoda':
    case 'traveloka':
    case 'trip':
    case 'booking':
    case 'klook':
    case 'vietnamairlines':
    case 'vexere':
    case 'vinwonders':
      return {
        bg: 'from-[#EFF8FF] via-white to-[#DBEAFE]',
        accent: '#0284C7',
        badgeText: 'Du lịch',
        highlightTitle: 'Vé máy bay, Khách sạn & Tour',
      };
    case 'cellphones':
    case 'samsung':
    case 'lg':
    case 'dyson':
    case 'electrolux':
    case 'nordvpn':
    case 'udemy':
      return {
        bg: 'from-[#F5F7FF] via-white to-[#E0E7FF]',
        accent: '#1D4ED8',
        badgeText: 'Điện tử',
        highlightTitle: 'Công nghệ, Gia dụng & Khóa học',
      };
    case 'adidas':
    case 'nike':
    case 'hm':
    case 'bitis':
    case 'jockey':
      return {
        bg: 'from-[#F9FAFB] via-white to-[#F3E8FF]',
        accent: '#18181B',
        badgeText: 'Thời trang',
        highlightTitle: 'Giày sneaker & Thời trang chính hãng',
      };
    case 'pnj':
    case 'dhc':
    case 'thefaceshop':
    case 'oliveyoung':
    case 'rohto':
    default:
      return {
        bg: 'from-[#FDF2F8] via-white to-[#FCE7F3]',
        accent: '#BE185D',
        badgeText: 'Làm đẹp',
        highlightTitle: 'Mỹ phẩm, Trang sức & Sức khỏe',
      };
  }
}

const BrandVectorArt: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'shopee':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="72" cy="50" r="38" fill="#FFD8CC" opacity="0.7" />
          {/* Shopping Bag */}
          <path
            d="M36 34 C36 22, 54 22, 54 34"
            fill="none"
            stroke="#EE4D2D"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <rect x="26" y="34" width="38" height="44" rx="7" fill="#EE4D2D" />
          <path d="M38 56 Q45 50 52 56" fill="none" stroke="#FFF" strokeWidth="3" strokeLinecap="round" />
          <circle cx="45" cy="48" r="3" fill="#FFF" />
          {/* Retro Handheld Console */}
          <rect x="58" y="24" width="42" height="58" rx="8" fill="#27272A" stroke="#FFF" strokeWidth="2" />
          <rect x="64" y="30" width="30" height="22" rx="3" fill="#38BDF8" />
          <path d="M70 41 L77 35 L84 41 L88 38" fill="none" stroke="#FFF" strokeWidth="2" strokeLinecap="round" />
          <path d="M67 62 H75 M71 58 V66" stroke="#A1A1AA" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="88" cy="60" r="2.5" fill="#F43F5E" />
          <circle cx="83" cy="65" r="2.5" fill="#FBBF24" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill="#FCE7F3" opacity="0.9" />
          {/* Cleanser / Serum Bottle */}
          <rect x="44" y="34" width="34" height="48" rx="10" fill="#14B8A6" stroke="#0F766E" strokeWidth="2" />
          <rect x="52" y="22" width="18" height="12" rx="3" fill="#E2E8F0" />
          <path d="M61 22 V15 H72" fill="none" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          <rect x="49" y="45" width="24" height="24" rx="4" fill="#FFF" opacity="0.9" />
          <circle cx="61" cy="57" r="6" fill="#2DD4BF" />
          {/* Sparkles */}
          <path d="M90 24 L93 31 L100 34 L93 37 L90 44 L87 37 L80 34 L87 31 Z" fill="#EC4899" />
          <circle cx="32" cy="62" r="5" fill="#2DD4BF" opacity="0.6" />
        </svg>
      );
    case 'lazada':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="70" cy="48" r="38" fill="#E0E7FF" opacity="0.85" />
          {/* Parcel Box */}
          <rect x="28" y="40" width="44" height="38" rx="6" fill="#4F46E5" />
          <path d="M28 52 H72" stroke="#818CF8" strokeWidth="3" />
          <path d="M50 40 V52" stroke="#F43F5E" strokeWidth="5" />
          {/* Wireless Mouse */}
          <rect x="66" y="24" width="32" height="52" rx="16" fill="#F8FAFC" stroke="#1E1B4B" strokeWidth="2.5" />
          <line x1="82" y1="24" x2="82" y2="44" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="79.5" y="31" width="5" height="9" rx="2.5" fill="#FF4F8B" />
        </svg>
      );
    case 'tiki':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="70" cy="48" r="38" fill="#DBEAFE" opacity="0.85" />
          {/* Mechanical Keyboard */}
          <rect x="24" y="42" width="76" height="34" rx="7" fill="#1E293B" stroke="#FFF" strokeWidth="2" />
          <rect x="30" y="48" width="10" height="7" rx="1.5" fill="#38BDF8" />
          <rect x="43" y="48" width="10" height="7" rx="1.5" fill="#F8FAFC" />
          <rect x="56" y="48" width="10" height="7" rx="1.5" fill="#F8FAFC" />
          <rect x="69" y="48" width="10" height="7" rx="1.5" fill="#F8FAFC" />
          <rect x="82" y="48" width="12" height="7" rx="1.5" fill="#F59E0B" />
          <rect x="30" y="59" width="14" height="7" rx="1.5" fill="#F8FAFC" />
          <rect x="47" y="59" width="28" height="7" rx="1.5" fill="#38BDF8" />
          <rect x="78" y="59" width="16" height="7" rx="1.5" fill="#F8FAFC" />
          {/* Fast Badge */}
          <circle cx="88" cy="28" r="13" fill="#1A94FF" />
          <path d="M89 20 L83 29 H88 L87 36 L94 27 H89 Z" fill="#FBBF24" />
        </svg>
      );
    case 'fpt':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="70" cy="48" r="36" fill="#FEE2E2" opacity="0.85" />
          {/* 65W Fast Charger */}
          <rect x="42" y="30" width="44" height="48" rx="9" fill="#FFF" stroke="#CB1C22" strokeWidth="2.5" />
          <rect x="52" y="18" width="6" height="12" rx="2" fill="#94A3B8" />
          <rect x="70" y="18" width="6" height="12" rx="2" fill="#94A3B8" />
          <rect x="55" y="42" width="18" height="5" rx="2.5" fill="#1E293B" />
          <path d="M66 51 L58 61 H64 L62 70 L72 59 H66 Z" fill="#F59E0B" />
        </svg>
      );
    case 'beautybox':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill="#FCE7F3" opacity="0.9" />
          {/* Skincare Jar + Lipstick */}
          <rect x="34" y="48" width="38" height="30" rx="8" fill="#F472B6" />
          <rect x="32" y="40" width="42" height="10" rx="4" fill="#FFF" stroke="#DB2777" strokeWidth="2" />
          <rect x="78" y="40" width="18" height="38" rx="4" fill="#18181B" />
          <path d="M81 40 V26 L93 22 V40 Z" fill="#E11D48" />
          <path d="M48 22 L51 28 L57 30 L51 32 L48 38 L45 32 L39 30 L45 28 Z" fill="#F59E0B" />
        </svg>
      );
    case 'vascara':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="70" cy="48" r="36" fill="#F3E8FF" opacity="0.85" />
          {/* Handbag */}
          <path d="M48 38 C48 20, 76 20, 76 38" fill="none" stroke="#1F2937" strokeWidth="4" strokeLinecap="round" />
          <rect x="34" y="38" width="56" height="40" rx="10" fill="#1F2937" />
          <path d="M34 46 L62 60 L90 46" fill="none" stroke="#D1D5DB" strokeWidth="2" />
          <rect x="57" y="55" width="10" height="9" rx="2" fill="#FBBF24" />
        </svg>
      );
    case 'apple':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="70" cy="48" r="36" fill="#E4E4E7" opacity="0.8" />
          {/* AirPods Case */}
          <rect x="38" y="30" width="52" height="46" rx="16" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="2.5" />
          <line x1="38" y1="45" x2="90" y2="45" stroke="#E4E4E7" strokeWidth="2" />
          <rect x="56" y="42" width="16" height="5" rx="2.5" fill="#A1A1AA" />
          <circle cx="64" cy="57" r="2.5" fill="#22C55E" />
          {/* Soundwaves */}
          <path d="M96 36 Q104 48 96 60" fill="none" stroke="#52525B" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M102 30 Q113 48 102 66" fill="none" stroke="#A1A1AA" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'agoda':
    case 'traveloka':
    case 'trip':
    case 'booking':
    case 'klook':
    case 'vietnamairlines':
    case 'vexere':
    case 'vinwonders':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="70" cy="48" r="36" fill="#DBEAFE" opacity="0.85" />
          {/* Travel Suitcase */}
          <rect x="46" y="20" width="22" height="14" rx="4" fill="none" stroke="#0284C7" strokeWidth="3" />
          <rect x="34" y="32" width="46" height="48" rx="8" fill="#0EA5E9" />
          <line x1="46" y1="32" x2="46" y2="80" stroke="#7DD3FC" strokeWidth="2.5" />
          <line x1="68" y1="32" x2="68" y2="80" stroke="#7DD3FC" strokeWidth="2.5" />
          {/* Airplane */}
          <path d="M74 26 L98 20 L86 38 L82 32 Z" fill="#F59E0B" />
        </svg>
      );
    case 'cellphones':
    case 'samsung':
    case 'lg':
    case 'dyson':
    case 'electrolux':
    case 'nordvpn':
    case 'udemy':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="70" cy="48" r="36" fill="#E0E7FF" opacity="0.85" />
          {/* Laptop / Smart Monitor */}
          <rect x="28" y="24" width="66" height="42" rx="6" fill="#1E293B" stroke="#FFF" strokeWidth="2" />
          <rect x="34" y="30" width="54" height="30" rx="3" fill="#38BDF8" />
          <path d="M20 70 H102 L96 78 H26 Z" fill="#94A3B8" />
          <circle cx="88" cy="26" r="8" fill="#22C55E" />
        </svg>
      );
    case 'adidas':
    case 'nike':
    case 'hm':
    case 'bitis':
    case 'jockey':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="70" cy="48" r="36" fill="#F3E8FF" opacity="0.85" />
          {/* Sneaker */}
          <path d="M26 64 C26 52, 44 46, 54 34 L72 44 C82 50, 96 52, 96 64 Z" fill="#18181B" />
          <rect x="24" y="64" width="74" height="10" rx="5" fill="#FFF" stroke="#D4D4D8" strokeWidth="2" />
          <line x1="48" y1="45" x2="58" y2="58" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="56" y1="42" x2="66" y2="55" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill="#FCE7F3" opacity="0.9" />
          {/* Beauty Bottle + Sparkle */}
          <rect x="40" y="34" width="38" height="44" rx="10" fill="#EC4899" />
          <rect x="49" y="22" width="20" height="12" rx="3" fill="#FFF" stroke="#DB2777" strokeWidth="2" />
          <rect x="48" y="46" width="22" height="18" rx="4" fill="#FFF" opacity="0.9" />
          <path d="M88 22 L91 28 L97 30 L91 32 L88 38 L85 32 L79 30 L85 28 Z" fill="#F59E0B" />
        </svg>
      );
  }
};

export const BrandHighlightList: React.FC<BrandHighlightListProps> = ({
  onSelectStore,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [scrollPos, setScrollPos] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const allStores = [...LINK_MARKETPLACES, ...DIRECT_BRANDS];

  const visibleStores = allStores.filter((store) => {
    const matchesCat =
      selectedCategory === 'all' ||
      getBrandCategory(store.id) === selectedCategory;
    if (!matchesCat) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.trim().toLowerCase();
    const theme = getCardTheme(store.id);
    return (
      store.name.toLowerCase().includes(q) ||
      theme.highlightTitle.toLowerCase().includes(q)
    );
  });

  const count = visibleStores.length;
  const maxStart = Math.max(0, count - 3);

  const CARD_H = 88;
  const GAP = 10;
  const SLOT_STEP = CARD_H + GAP;
  const TOP_RESERVE = maxStart > 0 ? 34 : 4;
  const BOTTOM_RESERVE = maxStart > 0 ? 40 : 8;
  const visibleSlots = Math.min(3, count);
  const viewportHeight =
    count === 0
      ? 0
      : TOP_RESERVE +
        (visibleSlots - 1) * SLOT_STEP +
        CARD_H +
        BOTTOM_RESERVE;

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0 });
    }
    setScrollPos(0);
  }, [selectedCategory, searchQuery]);

  const scrollToIndex = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(maxStart, targetIdx));
    scrollContainerRef.current?.scrollTo({
      top: clamped * SLOT_STEP,
      behavior: 'smooth',
    });
  };

  const handleScroll = () => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      if (!scrollContainerRef.current) return;
      setScrollPos(scrollContainerRef.current.scrollTop / SLOT_STEP);
    });
  };

  const roundedStart = Math.round(scrollPos);

  return (
    <div className="relative px-3.5 mt-3 pb-4 overflow-hidden">
      {/* Ambient Blurred Mesh Orbs behind glass cards */}
      <div className="pointer-events-none absolute -top-4 -left-10 w-48 h-48 rounded-full bg-[#FF9DBE]/25 blur-3xl" />
      <div className="pointer-events-none absolute top-32 -right-12 w-56 h-56 rounded-full bg-[#F95396]/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-6 left-6 w-52 h-52 rounded-full bg-[#A50064]/10 blur-3xl" />

      <div className="relative z-10">
        {/* Clean Section Header */}
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-[14px] font-semibold text-zinc-900">
            Thương hiệu
          </h2>

          {maxStart > 0 && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => scrollToIndex(roundedStart - 1)}
                disabled={scrollPos <= 0.05}
                aria-label="Cuộn lên"
                className="w-6 h-6 rounded-full bg-white/80 backdrop-blur-md border border-zinc-200/80 text-zinc-700 flex items-center justify-center disabled:opacity-35 active:scale-95 transition"
              >
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => scrollToIndex(roundedStart + 1)}
                disabled={scrollPos >= maxStart - 0.05}
                aria-label="Trượt thẻ tiếp lên"
                className="w-6 h-6 rounded-full bg-white/80 backdrop-blur-md border border-zinc-200/80 text-zinc-700 flex items-center justify-center disabled:opacity-35 active:scale-95 transition"
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Frosted Glass Brand Search Bar */}
        <div className="bg-white/75 backdrop-blur-xl rounded-full border border-white/90 ring-1 ring-pink-200/50 px-3 py-1.5 flex items-center gap-2 shadow-[0_4px_16px_rgba(165,0,100,0.06)] mb-2.5 focus-within:ring-momo-400 transition">
          <Search className="w-3.5 h-3.5 text-momo-600 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm nhanh Shopee, TikTok, Lazada, Apple..."
            className="flex-1 min-w-0 bg-transparent text-[12px] text-zinc-800 placeholder:text-zinc-400 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Xóa tìm kiếm"
              className="text-zinc-400 hover:text-zinc-700"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Frosted Glass Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-3 py-1 rounded-full text-[11px] font-medium whitespace-nowrap border backdrop-blur-md transition active:scale-95 ${
                  active
                    ? 'bg-momo-600/95 border-momo-600 text-white shadow-sm shadow-momo-600/20'
                    : 'bg-white/70 border-white/90 ring-1 ring-zinc-200/70 text-zinc-700 hover:bg-white/90'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Native Scrollable 3-Card List with Upward & Downward Stacks */}
        {count === 0 ? (
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl border border-white/90 p-5 text-center text-[12px] text-zinc-500 shadow-xs">
            Không tìm thấy thương hiệu &ldquo;{searchQuery}&rdquo;.
          </div>
        ) : (
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            style={{
              height: `${viewportHeight}px`,
              WebkitOverflowScrolling: 'touch',
            }}
            className="relative overflow-y-auto no-scrollbar snap-y snap-proximity overscroll-y-contain"
          >
            {/* Zero-height sticky stage so snap track starts at exact y = 0 */}
            <div className="sticky top-0 left-0 right-0 h-0 overflow-visible z-10">
              <div
                style={{ height: `${viewportHeight}px` }}
                className="relative overflow-hidden"
              >
                {visibleStores.map((store, idx) => {
                  const pos = idx - scrollPos;
                  // Virtualize: only mount cards near the visible 3-card window + stacks
                  if (pos < -3.5 || pos > 5.5) return null;

                  const theme = getCardTheme(store.id);

                  let translateY = TOP_RESERVE;
                  let scale = 1;
                  let opacity = 1;
                  let blurPx = 0;
                  let zIndex = 30;
                  let interactive = true;
                  let stackKind: 'up' | 'down' | 'none' = 'none';

                  if (pos < 0) {
                    stackKind = 'up';
                    const upDepth = -pos;
                    const clamped = Math.min(upDepth, 3);
                    translateY = TOP_RESERVE - clamped * 11;
                    scale = 1 - clamped * 0.045;
                    opacity =
                      upDepth <= 3 ? Math.max(0.38, 1 - clamped * 0.22) : 0;
                    blurPx = clamped * 0.9;
                    zIndex = Math.round(24 - upDepth);
                    interactive = upDepth <= 3;
                  } else if (pos <= 2) {
                    translateY = TOP_RESERVE + pos * SLOT_STEP;
                    scale = 1;
                    opacity = 1;
                    blurPx = 0;
                    zIndex = 30;
                  } else {
                    stackKind = 'down';
                    const downDepth = pos - 2;
                    const clamped = Math.min(downDepth, 3);
                    translateY = TOP_RESERVE + 2 * SLOT_STEP + clamped * 12;
                    scale = 1 - clamped * 0.045;
                    opacity =
                      downDepth <= 3 ? Math.max(0.38, 1 - clamped * 0.22) : 0;
                    blurPx = clamped * 0.9;
                    zIndex = Math.round(24 - downDepth);
                    interactive = downDepth <= 3;
                  }

                  const inStack = stackKind !== 'none';

                  return (
                    <button
                      key={store.id}
                      type="button"
                      disabled={!interactive}
                      onClick={() => {
                        if (stackKind === 'down') {
                          scrollToIndex(roundedStart + 1);
                        } else if (stackKind === 'up') {
                          scrollToIndex(roundedStart - 1);
                        } else {
                          onSelectStore(store);
                        }
                      }}
                      style={{
                        height: `${CARD_H}px`,
                        zIndex,
                        opacity,
                        filter: blurPx > 0.15 ? `blur(${blurPx}px)` : 'none',
                        transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
                        willChange: 'transform, opacity',
                      }}
                      className="group absolute inset-x-0 top-0 text-left rounded-2xl bg-white/85 backdrop-blur-md border border-white/90 ring-1 ring-pink-200/50 shadow-[0_6px_18px_rgba(30,28,28,0.06)] overflow-hidden flex items-stretch justify-between hover:bg-white hover:ring-momo-300/80 active:scale-[0.98]"
                    >
                      {/* Brand Tint + Top Specular Highlight */}
                      <div
                        className={`pointer-events-none absolute inset-0 bg-gradient-to-r ${theme.bg} opacity-60`}
                      />
                      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />

                      {/* Left Info */}
                      <div className="relative z-10 flex-1 min-w-0 p-2.5 flex flex-col justify-between">
                        <div className="flex items-center gap-1.5">
                          <span
                            className="w-6 h-6 rounded-lg text-white font-medium text-[9.5px] flex items-center justify-center shadow-xs shrink-0"
                            style={{ backgroundColor: store.brandColor }}
                          >
                            {store.shortLabel}
                          </span>
                          <span className="text-[12.5px] font-semibold text-zinc-900 truncate">
                            {store.name}
                          </span>
                          <span className="px-1.5 py-0.5 rounded-full bg-white/85 border border-white text-[8.5px] font-normal text-zinc-600 inline-flex items-center gap-0.5 shrink-0">
                            <Zap className="w-2.5 h-2.5 text-momo-600" />
                            {theme.badgeText}
                          </span>
                        </div>

                        <div>
                          <div className="flex items-center gap-1">
                            <p
                              className="text-[15px] font-semibold leading-tight tracking-tight"
                              style={{ color: theme.accent }}
                            >
                              Hoàn đến {store.cashbackRate}
                            </p>
                            <ArrowUpRight className="w-3.5 h-3.5 text-momo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <p className="text-[10.5px] font-normal text-zinc-600 truncate mt-0.5">
                            {theme.highlightTitle} • vd{' '}
                            {store.estimatedToastLabel}
                          </p>
                        </div>
                      </div>

                      {/* Right 2D Vector Art with Slide Parallax */}
                      <div
                        style={{
                          transform: inStack
                            ? `translateY(${stackKind === 'down' ? 6 : -6}px) scale(0.92)`
                            : 'translateY(0px) scale(1)',
                        }}
                        className="relative z-10 w-[94px] shrink-0 p-1.5 flex items-center justify-center"
                      >
                        <BrandVectorArt id={store.id} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Snap Scroll Track starting at exact y = 0 */}
            {Array.from({ length: maxStart + 1 }).map((_, i) => (
              <div
                key={`snap-${i}`}
                style={{ height: `${SLOT_STEP}px` }}
                className="snap-start pointer-events-none"
                aria-hidden="true"
              />
            ))}
            {maxStart > 0 && (
              <div
                style={{ height: `${Math.max(0, viewportHeight - SLOT_STEP)}px` }}
                className="pointer-events-none"
                aria-hidden="true"
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};
