import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Search, Zap, X } from 'lucide-react';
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
  const [searchQuery, setSearchQuery] = useState('');
  const [scrollPos, setScrollPos] = useState(0);
  const carouselRef = useRef<HTMLDivElement | null>(null);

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

  const cardWidth = 256;
  const cardGap = 12;
  const step = cardWidth + cardGap;

  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      setScrollPos(0);
    }
  }, [selectedCategory, searchQuery]);

  const handleScroll = () => {
    if (!carouselRef.current) return;
    setScrollPos(carouselRef.current.scrollLeft / step);
  };

  return (
    <div className="relative mt-3 pb-4 overflow-hidden">
      {/* Ambient Blurred Mesh Orbs behind glass cards */}
      <div className="pointer-events-none absolute -top-4 -left-10 w-48 h-48 rounded-full bg-[#FF9DBE]/25 blur-3xl" />
      <div className="pointer-events-none absolute top-28 -right-12 w-56 h-56 rounded-full bg-[#F95396]/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-6 left-6 w-52 h-52 rounded-full bg-[#A50064]/10 blur-3xl" />

      <div className="relative z-10">
        {/* Clean Section Header */}
        <div className="px-3.5 mb-2">
          <h2 className="text-[14px] font-semibold text-zinc-900">
            Thương hiệu
          </h2>
        </div>

        {/* Frosted Glass Brand Search Bar */}
        <div className="px-3.5 mb-2.5">
          <div className="bg-white/75 backdrop-blur-xl rounded-full border border-white/90 ring-1 ring-pink-200/50 px-3 py-1.5 flex items-center gap-2 shadow-[0_4px_16px_rgba(165,0,100,0.06)] focus-within:ring-momo-400 transition">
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
        </div>

        {/* Frosted Glass Category Pills */}
        <div className="px-3.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2.5">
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

        {/* Horizontal Sliding Parallax Glass Carousel (multiple cards visible) */}
        {visibleStores.length === 0 ? (
          <div className="mx-3.5 bg-white/70 backdrop-blur-xl rounded-2xl border border-white/90 p-5 text-center text-[12px] text-zinc-500 shadow-xs">
            Không tìm thấy thương hiệu &ldquo;{searchQuery}&rdquo;.
          </div>
        ) : (
          <>
            <div
              ref={carouselRef}
              onScroll={handleScroll}
              className="flex items-center gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory px-3.5 py-2"
            >
              {visibleStores.map((store, idx) => {
                const theme = getCardTheme(store.id);
                const dist = idx - scrollPos;
                const absDist = Math.min(1.5, Math.abs(dist));
                const scale = 1 - absDist * 0.065;
                const blurPx = absDist * 1.15;
                const opacity = 1 - absDist * 0.22;
                const parallaxArtX = dist * 16;

                return (
                  <button
                    key={store.id}
                    type="button"
                    onClick={() => onSelectStore(store)}
                    style={{
                      width: `${cardWidth}px`,
                      transform: `scale(${scale})`,
                      opacity,
                      filter: blurPx > 0.15 ? `blur(${blurPx}px)` : 'none',
                    }}
                    className="group relative shrink-0 snap-start text-left rounded-3xl bg-white/68 backdrop-blur-xl border border-white/90 ring-1 ring-pink-200/50 shadow-[0_10px_26px_rgba(30,28,28,0.07)] overflow-hidden flex items-stretch justify-between h-[112px] active:scale-[0.97] transition-[box-shadow] duration-200"
                  >
                    {/* Brand Glass Tint */}
                    <div
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-r ${theme.bg} opacity-60`}
                    />
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />

                    {/* Left Info */}
                    <div className="relative z-10 flex-1 min-w-0 p-3 flex flex-col justify-between">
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
                      </div>

                      <div>
                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-white/85 border border-white text-[8.5px] font-normal text-zinc-600 mb-1">
                          <Zap className="w-2.5 h-2.5 text-momo-600" />
                          {theme.badgeText}
                        </span>
                        <div className="flex items-center gap-1">
                          <p
                            className="text-[15px] font-semibold leading-tight tracking-tight"
                            style={{ color: theme.accent }}
                          >
                            Hoàn đến {store.cashbackRate}
                          </p>
                          <ArrowUpRight className="w-3.5 h-3.5 text-momo-600 opacity-70" />
                        </div>
                        <p className="text-[10px] font-normal text-zinc-600 truncate mt-0.5">
                          {theme.highlightTitle}
                        </p>
                      </div>
                    </div>

                    {/* Right 2D Vector Art with Parallax Shift */}
                    <div
                      style={{
                        transform: `translateX(${parallaxArtX}px)`,
                      }}
                      className="relative z-10 w-[96px] shrink-0 p-1.5 flex items-center justify-center"
                    >
                      <BrandVectorArt id={store.id} />
                    </div>
                  </button>
                );
              })}
              <div className="w-14 shrink-0" aria-hidden="true" />
            </div>

            {/* Compact Quick-Access Brand Grid (see all brands at a glance) */}
            <div className="px-3.5 mt-2">
              <div className="bg-white/65 backdrop-blur-xl rounded-2xl border border-white/90 ring-1 ring-pink-100/70 p-2.5 grid grid-cols-4 gap-2 shadow-xs">
                {visibleStores.map((store) => (
                  <button
                    key={`quick-${store.id}`}
                    type="button"
                    onClick={() => onSelectStore(store)}
                    className="flex flex-col items-center gap-1 py-1.5 px-1 rounded-xl hover:bg-white/80 active:scale-95 transition"
                  >
                    <span
                      className="w-8 h-8 rounded-xl text-white font-medium text-[10.5px] flex items-center justify-center shadow-xs"
                      style={{ backgroundColor: store.brandColor }}
                    >
                      {store.shortLabel}
                    </span>
                    <span className="text-[10px] font-normal text-zinc-800 truncate max-w-full">
                      {store.name}
                    </span>
                    <span className="text-[9px] font-medium text-momo-600 leading-none">
                      {store.cashbackRate}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
