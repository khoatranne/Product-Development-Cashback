import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Zap, Sparkles } from 'lucide-react';
import { DIRECT_BRANDS, LINK_MARKETPLACES } from '../data/mockData';
import { StoreItem } from '../types';

interface BrandHighlightListProps {
  onSelectStore: (store: StoreItem) => void;
}

type CategoryKey = 'all' | 'ecommerce' | 'tech' | 'beauty' | 'fashion';

const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: 'all', label: 'Tất cả' },
  { key: 'ecommerce', label: 'Thương Mại Điện Tử' },
  { key: 'tech', label: 'Điện Tử' },
  { key: 'beauty', label: 'Làm Đẹp' },
  { key: 'fashion', label: 'Thời Trang' },
];

function getBrandCategory(id: string): CategoryKey {
  if (id === 'fpt' || id === 'apple') return 'tech';
  if (id === 'beautybox') return 'beauty';
  if (id === 'vascara') return 'fashion';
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
    default:
      return {
        bg: 'from-[#F4F4F5] via-white to-[#E4E4E7]',
        accent: '#18181B',
        badgeText: 'Mở trực tiếp',
        highlightTitle: 'AirPods 4 & Hệ sinh thái Apple',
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
    default:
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
  }
};

export const BrandHighlightList: React.FC<BrandHighlightListProps> = ({
  onSelectStore,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef<number | null>(null);
  const didSwipeRef = useRef(false);

  const allStores = [...LINK_MARKETPLACES, ...DIRECT_BRANDS];

  const visibleStores = allStores.filter((store) =>
    selectedCategory === 'all'
      ? true
      : getBrandCategory(store.id) === selectedCategory
  );

  const count = visibleStores.length;
  const safeActive = count > 0 ? activeIndex % count : 0;

  const goNext = () => {
    if (count <= 1) return;
    setActiveIndex((i) => (i + 1) % count);
  };

  const goPrev = () => {
    if (count <= 1) return;
    setActiveIndex((i) => (i - 1 + count) % count);
  };

  const handleCategoryChange = (key: CategoryKey) => {
    setSelectedCategory(key);
    setActiveIndex(0);
    setDragX(0);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    startXRef.current = e.clientX;
    didSwipeRef.current = false;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (startXRef.current === null) return;
    const dx = e.clientX - startXRef.current;
    if (Math.abs(dx) > 6) {
      didSwipeRef.current = true;
    }
    setDragX(dx);
  };

  const handlePointerUp = () => {
    if (startXRef.current === null) return;
    if (dragX < -44) {
      goNext();
    } else if (dragX > 44) {
      goPrev();
    }
    startXRef.current = null;
    setIsDragging(false);
    setDragX(0);
  };

  return (
    <div className="px-4 mt-5">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <h2 className="text-[13px] font-medium text-zinc-900">
            Thương hiệu nổi bật
          </h2>
          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-momo-50 text-momo-700 text-[9px] font-normal">
            <Sparkles className="w-2.5 h-2.5" />
            Ưu đãi hot
          </span>
        </div>
        <span className="text-[10.5px] font-normal text-momo-600 inline-flex items-center">
          {safeActive + 1}/{count} đối tác
        </span>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.key;
          return (
            <button
              key={cat.key}
              type="button"
              onClick={() => handleCategoryChange(cat.key)}
              className={`px-3 py-1 rounded-full text-[11px] font-medium whitespace-nowrap border transition ${
                active
                  ? 'bg-momo-600 border-momo-600 text-white shadow-xs'
                  : 'bg-white border-zinc-200 text-zinc-600 hover:border-momo-200'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Interactive Sliding Card Deck with Blur & Depth */}
      <div
        className="relative h-[182px] mt-10 select-none touch-pan-y"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {visibleStores.map((store, idx) => {
          const offset = (idx - safeActive + count) % count;
          const isFront = offset === 0;
          const isVisible = offset <= 3;

          if (!isVisible) return null;

          const theme = getCardTheme(store.id);
          const translateY = -offset * 18;
          const scale = 1 - offset * 0.048;
          const blurPx = isFront ? 0 : offset * 0.9;
          const opacity = isFront ? 1 : Math.max(0.45, 1 - offset * 0.2);
          const zIndex = 30 - offset;
          const frontDragTransform = isFront
            ? `translateX(${dragX}px) rotate(${dragX * 0.03}deg)`
            : '';

          return (
            <button
              key={store.id}
              type="button"
              onClick={() => {
                if (didSwipeRef.current) return;
                if (isFront) {
                  onSelectStore(store);
                } else {
                  setActiveIndex(idx);
                }
              }}
              style={{
                zIndex,
                opacity,
                filter: blurPx > 0 ? `blur(${blurPx}px)` : 'none',
                transform: `translateY(${translateY}px) scale(${scale}) ${frontDragTransform}`,
                transition:
                  isFront && isDragging
                    ? 'none'
                    : 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease, filter 320ms ease',
              }}
              className={`absolute inset-x-0 bottom-2 text-left rounded-3xl bg-gradient-to-r ${theme.bg} border border-zinc-200/90 shadow-[0_12px_28px_rgba(0,0,0,0.09)] overflow-hidden flex items-stretch justify-between h-[118px] cursor-pointer`}
            >
              {/* Left Info */}
              <div className="flex-1 min-w-0 p-3 flex flex-col justify-between">
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-6 h-6 rounded-lg text-white font-medium text-[9.5px] flex items-center justify-center shadow-xs shrink-0"
                    style={{ backgroundColor: store.brandColor }}
                  >
                    {store.shortLabel}
                  </span>
                  <span className="text-[12.5px] font-medium text-zinc-900 truncate">
                    {store.name}
                  </span>
                  <span className="px-1.5 py-0.5 rounded-full bg-white/90 border border-zinc-200/80 text-[8.5px] font-normal text-zinc-600 inline-flex items-center gap-0.5 shrink-0">
                    <Zap className="w-2.5 h-2.5 text-momo-600" />
                    {theme.badgeText}
                  </span>
                </div>

                <div>
                  <p
                    className="text-[17px] font-semibold leading-tight tracking-tight"
                    style={{ color: theme.accent }}
                  >
                    Hoàn đến {store.cashbackRate}
                  </p>
                  <p className="text-[10.5px] font-normal text-zinc-600 truncate mt-0.5">
                    {theme.highlightTitle} • vd {store.estimatedToastLabel}
                  </p>
                </div>
              </div>

              {/* Right 2D Vector Highlight Graphic */}
              <div className="w-[104px] shrink-0 p-1.5 flex items-center justify-center relative">
                <BrandVectorArt id={store.id} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Deck Controls: Prev / Dots / Next */}
      {count > 1 && (
        <div className="mt-1 flex items-center justify-between px-1">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Thẻ trước"
            className="w-7 h-7 rounded-full bg-white border border-zinc-200 text-zinc-700 flex items-center justify-center shadow-xs active:scale-95 transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5">
            {visibleStores.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={s.name}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === safeActive
                    ? 'w-5 bg-momo-600'
                    : 'w-1.5 bg-zinc-300 hover:bg-zinc-400'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Thẻ tiếp theo"
            className="w-7 h-7 rounded-full bg-white border border-zinc-200 text-zinc-700 flex items-center justify-center shadow-xs active:scale-95 transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
