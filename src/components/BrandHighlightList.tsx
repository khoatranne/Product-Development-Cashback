import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Search, Zap, X } from 'lucide-react';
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
        badgeText: 'Hoàn 48H',
        highlightTitle: 'Sạc nhanh & Phụ kiện Anker',
      };
    case 'beautybox':
      return {
        bg: 'from-[#FDF2F8] via-white to-[#FCE7F3]',
        accent: '#BE185D',
        badgeText: 'Hoàn 48H',
        highlightTitle: 'Dưỡng da Hàn Quốc chính hãng',
      };
    case 'vascara':
      return {
        bg: 'from-[#F9FAFB] via-white to-[#F3E8FF]',
        accent: '#8B5CF6',
        badgeText: 'Hoàn 48H',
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
      return {
        bg: 'from-[#EFF6FF] via-white to-[#DBEAFE]',
        accent: '#5392F9',
        badgeText: 'Du lịch',
        highlightTitle: 'Đặt phòng khách sạn toàn cầu',
      };
    case 'traveloka':
      return {
        bg: 'from-[#EBF8FF] via-white to-[#BAE6FD]',
        accent: '#0194F3',
        badgeText: 'Du lịch',
        highlightTitle: 'Vé máy bay & Khách sạn',
      };
    case 'trip':
      return {
        bg: 'from-[#EFF6FF] via-white to-[#C7D2FE]',
        accent: '#287DFA',
        badgeText: 'Du lịch',
        highlightTitle: 'Combo bay & Nghỉ dưỡng',
      };
    case 'booking':
      return {
        bg: 'from-[#EEF2FF] via-white to-[#DBEAFE]',
        accent: '#003580',
        badgeText: 'Du lịch',
        highlightTitle: 'Resort & Homestay giá tốt',
      };
    case 'klook':
      return {
        bg: 'from-[#FFF3EB] via-white to-[#FED7AA]',
        accent: '#FF5B00',
        badgeText: 'Vui chơi',
        highlightTitle: 'Vé công viên & Tour trải nghiệm',
      };
    case 'vietnamairlines':
      return {
        bg: 'from-[#ECFEFF] via-white to-[#CFFAFE]',
        accent: '#006885',
        badgeText: 'Hàng không',
        highlightTitle: 'Vé máy bay nội địa & Quốc tế',
      };
    case 'vexere':
      return {
        bg: 'from-[#EFF6FF] via-white to-[#FEF08A]',
        accent: '#2474E5',
        badgeText: 'Xe khách',
        highlightTitle: 'Vé xe Limousine & Giường nằm',
      };
    case 'vinwonders':
      return {
        bg: 'from-[#FFF7ED] via-white to-[#FED7AA]',
        accent: '#EA580C',
        badgeText: 'Giải trí',
        highlightTitle: 'Vé VinWonders & Safari',
      };
    case 'cellphones':
      return {
        bg: 'from-[#FEF2F2] via-white to-[#FECACA]',
        accent: '#D70018',
        badgeText: 'Điện tử',
        highlightTitle: 'Smartphone, Laptop & Âm thanh',
      };
    case 'samsung':
      return {
        bg: 'from-[#EEF2FF] via-white to-[#C7D2FE]',
        accent: '#1428A0',
        badgeText: 'Điện tử',
        highlightTitle: 'Galaxy Watch, TV & Điện thoại',
      };
    case 'lg':
      return {
        bg: 'from-[#FDF2F8] via-white to-[#FBCFE8]',
        accent: '#A50034',
        badgeText: 'Điện tử',
        highlightTitle: 'Màn hình UltraGear & Tủ lạnh',
      };
    case 'dyson':
      return {
        bg: 'from-[#FAF5FF] via-white to-[#E9D5FF]',
        accent: '#7E22CE',
        badgeText: 'Gia dụng',
        highlightTitle: 'Máy sấy tóc & Hút bụi Dyson',
      };
    case 'electrolux':
      return {
        bg: 'from-[#EFF6FF] via-white to-[#CBD5E1]',
        accent: '#011E41',
        badgeText: 'Gia dụng',
        highlightTitle: 'Nồi chiên & Máy giặt thông minh',
      };
    case 'nordvpn':
      return {
        bg: 'from-[#EFF6FF] via-white to-[#BFDBFE]',
        accent: '#4687FF',
        badgeText: 'Bảo mật',
        highlightTitle: 'VPN tốc độ cao đa thiết bị',
      };
    case 'udemy':
      return {
        bg: 'from-[#FAF5FF] via-white to-[#E9D5FF]',
        accent: '#A435F0',
        badgeText: 'Học tập',
        highlightTitle: 'Khóa học Lập trình & Thiết kế',
      };
    case 'adidas':
      return {
        bg: 'from-[#F4F4F5] via-white to-[#E4E4E7]',
        accent: '#111111',
        badgeText: 'Thời trang',
        highlightTitle: 'Giày chạy bộ Ultraboost & Đồ tập',
      };
    case 'nike':
      return {
        bg: 'from-[#F3F4F6] via-white to-[#FED7AA]',
        accent: '#EA580C',
        badgeText: 'Thời trang',
        highlightTitle: 'Sneaker Air Force 1 & Running',
      };
    case 'hm':
      return {
        bg: 'from-[#FEF2F2] via-white to-[#FECACA]',
        accent: '#CC0000',
        badgeText: 'Thời trang',
        highlightTitle: 'Thời trang Casual & Linen',
      };
    case 'bitis':
      return {
        bg: 'from-[#EFF6FF] via-white to-[#BFDBFE]',
        accent: '#005BAC',
        badgeText: 'Thời trang',
        highlightTitle: "Biti's Hunter & Giày thể thao",
      };
    case 'jockey':
      return {
        bg: 'from-[#F4F4F5] via-white to-[#D4D4D8]',
        accent: '#18181B',
        badgeText: 'Thời trang',
        highlightTitle: 'Đồ mặc nhà & Cotton Active',
      };
    case 'pnj':
      return {
        bg: 'from-[#EFF6FF] via-white to-[#FEF3C7]',
        accent: '#003A70',
        badgeText: 'Trang sức',
        highlightTitle: 'Trang sức Vàng Bạc & Kim cương',
      };
    case 'dhc':
      return {
        bg: 'from-[#EFF6FF] via-white to-[#FDE68A]',
        accent: '#003087',
        badgeText: 'Sức khỏe',
        highlightTitle: 'Vitamin & Thực phẩm bổ sung Nhật',
      };
    case 'thefaceshop':
      return {
        bg: 'from-[#F0FDF4] via-white to-[#DCFCE7]',
        accent: '#15803D',
        badgeText: 'Làm đẹp',
        highlightTitle: 'Skincare thiên nhiên Hàn Quốc',
      };
    case 'oliveyoung':
      return {
        bg: 'from-[#F7FEE7] via-white to-[#D9F99D]',
        accent: '#65A30D',
        badgeText: 'Làm đẹp',
        highlightTitle: 'Mặt nạ & Mỹ phẩm nội địa Hàn',
      };
    case 'rohto':
    default:
      return {
        bg: 'from-[#F0F9FF] via-white to-[#BAE6FD]',
        accent: '#0284C7',
        badgeText: 'Làm đẹp',
        highlightTitle: 'Chống nắng Sunplay & Chăm sóc da',
      };
  }
}

const BrandVectorArt: React.FC<{ id: string; accent: string }> = ({
  id,
  accent,
}) => {
  switch (id) {
    case 'shopee':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="72" cy="50" r="38" fill={accent} opacity="0.16" />
          <path d="M36 34 C36 22, 54 22, 54 34" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          <rect x="26" y="34" width="38" height="44" rx="7" fill={accent} />
          <circle cx="45" cy="48" r="3" fill="#FFF" />
          <rect x="58" y="24" width="42" height="58" rx="8" fill="#27272A" stroke="#FFF" strokeWidth="2" />
          <rect x="64" y="30" width="30" height="22" rx="3" fill="#38BDF8" />
          <circle cx="88" cy="60" r="2.5" fill="#F43F5E" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill="#EC4899" opacity="0.15" />
          <rect x="44" y="34" width="34" height="48" rx="10" fill="#14B8A6" stroke={accent} strokeWidth="2" />
          <rect x="52" y="22" width="18" height="12" rx="3" fill="#E2E8F0" />
          <rect x="49" y="45" width="24" height="24" rx="4" fill="#FFF" opacity="0.9" />
          <path d="M90 24 L93 31 L100 34 L93 37 L90 44 L87 37 L80 34 L87 31 Z" fill="#EC4899" />
        </svg>
      );
    case 'lazada':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="70" cy="48" r="38" fill={accent} opacity="0.14" />
          <rect x="28" y="40" width="44" height="38" rx="6" fill={accent} />
          <path d="M50 40 V52" stroke="#F43F5E" strokeWidth="5" />
          <rect x="66" y="24" width="32" height="52" rx="16" fill="#F8FAFC" stroke={accent} strokeWidth="2.5" />
          <rect x="79.5" y="31" width="5" height="9" rx="2.5" fill="#FF4F8B" />
        </svg>
      );
    case 'tiki':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="70" cy="48" r="38" fill={accent} opacity="0.16" />
          <rect x="24" y="42" width="76" height="34" rx="7" fill="#1E293B" stroke="#FFF" strokeWidth="2" />
          <rect x="30" y="48" width="10" height="7" rx="1.5" fill={accent} />
          <rect x="43" y="48" width="24" height="7" rx="1.5" fill="#F8FAFC" />
          <rect x="47" y="59" width="28" height="7" rx="1.5" fill={accent} />
          <circle cx="88" cy="28" r="13" fill={accent} />
          <path d="M89 20 L83 29 H88 L87 36 L94 27 H89 Z" fill="#FBBF24" />
        </svg>
      );
    case 'fpt':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="70" cy="48" r="36" fill={accent} opacity="0.14" />
          <rect x="42" y="30" width="44" height="48" rx="9" fill="#FFF" stroke={accent} strokeWidth="2.5" />
          <rect x="52" y="18" width="6" height="12" rx="2" fill="#94A3B8" />
          <rect x="70" y="18" width="6" height="12" rx="2" fill="#94A3B8" />
          <path d="M66 47 L58 58 H64 L62 68 L72 56 H66 Z" fill="#F59E0B" />
        </svg>
      );
    case 'beautybox':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill={accent} opacity="0.15" />
          <rect x="34" y="48" width="38" height="30" rx="8" fill={accent} />
          <rect x="32" y="40" width="42" height="10" rx="4" fill="#FFF" stroke={accent} strokeWidth="2" />
          <rect x="78" y="40" width="18" height="38" rx="4" fill="#18181B" />
          <path d="M81 40 V26 L93 22 V40 Z" fill="#F43F5E" />
        </svg>
      );
    case 'vascara':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="70" cy="48" r="36" fill={accent} opacity="0.16" />
          <path d="M48 38 C48 20, 76 20, 76 38" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          <rect x="34" y="38" width="56" height="40" rx="10" fill={accent} />
          <rect x="57" y="55" width="10" height="9" rx="2" fill="#FBBF24" />
        </svg>
      );
    case 'apple':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="70" cy="48" r="36" fill={accent} opacity="0.12" />
          <rect x="38" y="30" width="52" height="46" rx="16" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="2.5" />
          <line x1="38" y1="45" x2="90" y2="45" stroke="#E4E4E7" strokeWidth="2" />
          <circle cx="64" cy="57" r="2.5" fill="#22C55E" />
          <path d="M96 36 Q104 48 96 60" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'agoda':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="70" cy="48" r="36" fill={accent} opacity="0.15" />
          <rect x="36" y="24" width="44" height="54" rx="6" fill={accent} />
          <rect x="44" y="32" width="10" height="10" rx="2" fill="#FFF" />
          <rect x="62" y="32" width="10" height="10" rx="2" fill="#FFF" />
          <rect x="44" y="48" width="10" height="10" rx="2" fill="#FFF" />
          <rect x="62" y="48" width="10" height="10" rx="2" fill="#FFF" />
          <circle cx="88" cy="64" r="10" fill="#F59E0B" />
        </svg>
      );
    case 'traveloka':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="70" cy="48" r="36" fill={accent} opacity="0.16" />
          <rect x="30" y="36" width="64" height="34" rx="8" fill={accent} />
          <line x1="72" y1="36" x2="72" y2="70" stroke="#FFF" strokeWidth="2" strokeDasharray="3 3" />
          <path d="M40 52 L58 46 L52 58 Z" fill="#FFF" />
          <circle cx="85" cy="28" r="8" fill="#38BDF8" />
        </svg>
      );
    case 'trip':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="64" cy="50" r="30" fill={accent} opacity="0.16" />
          <circle cx="60" cy="50" r="24" fill="none" stroke={accent} strokeWidth="2.5" />
          <ellipse cx="60" cy="50" rx="11" ry="24" fill="none" stroke={accent} strokeWidth="2" />
          <line x1="36" y1="50" x2="84" y2="50" stroke={accent} strokeWidth="2" />
          <path d="M76 22 L98 18 L86 36 Z" fill="#F59E0B" />
        </svg>
      );
    case 'booking':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="70" cy="48" r="36" fill={accent} opacity="0.14" />
          <rect x="28" y="46" width="66" height="24" rx="5" fill={accent} />
          <rect x="34" y="36" width="20" height="10" rx="4" fill="#93C5FD" />
          <rect x="58" y="36" width="20" height="10" rx="4" fill="#93C5FD" />
          <path d="M84 22 L87 28 L93 29 L88 33 L89 39 L84 36 L79 39 L80 33 L75 29 L81 28 Z" fill="#FBBF24" />
        </svg>
      );
    case 'klook':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill={accent} opacity="0.16" />
          <circle cx="66" cy="48" r="24" fill="none" stroke={accent} strokeWidth="3" />
          <circle cx="66" cy="24" r="5" fill="#F59E0B" />
          <circle cx="90" cy="48" r="5" fill={accent} />
          <circle cx="66" cy="72" r="5" fill="#EC4899" />
          <circle cx="42" cy="48" r="5" fill="#0EA5E9" />
          <path d="M56 76 L66 52 L76 76" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'vietnamairlines':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="70" cy="48" r="36" fill={accent} opacity="0.15" />
          <path d="M26 56 L78 38 L98 44 L44 64 Z" fill={accent} />
          <path d="M54 44 L46 24 L60 28 L66 42 Z" fill="#F59E0B" />
          <circle cx="88" cy="64" r="6" fill="#FBBF24" />
        </svg>
      );
    case 'vexere':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="70" cy="48" r="36" fill={accent} opacity="0.15" />
          <rect x="34" y="24" width="52" height="50" rx="10" fill={accent} />
          <rect x="40" y="30" width="40" height="20" rx="4" fill="#E0F2FE" />
          <circle cx="44" cy="62" r="4" fill="#FACC15" />
          <circle cx="76" cy="62" r="4" fill="#FACC15" />
        </svg>
      );
    case 'vinwonders':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill={accent} opacity="0.16" />
          <rect x="36" y="44" width="16" height="32" fill={accent} />
          <rect x="52" y="32" width="20" height="44" fill="#F97316" />
          <rect x="72" y="44" width="16" height="32" fill={accent} />
          <polygon points="34,44 44,28 54,44" fill="#FBBF24" />
          <polygon points="50,32 62,14 74,32" fill="#EF4444" />
          <polygon points="70,44 80,28 90,44" fill="#FBBF24" />
        </svg>
      );
    case 'cellphones':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="70" cy="48" r="36" fill={accent} opacity="0.15" />
          <rect x="42" y="20" width="40" height="60" rx="8" fill="#18181B" stroke={accent} strokeWidth="2.5" />
          <rect x="47" y="27" width="30" height="42" rx="4" fill={accent} />
          <circle cx="56" cy="36" r="4" fill="#FFF" />
          <circle cx="56" cy="46" r="4" fill="#FFF" />
        </svg>
      );
    case 'samsung':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill={accent} opacity="0.14" />
          <rect x="52" y="16" width="24" height="64" rx="6" fill={accent} opacity="0.7" />
          <circle cx="64" cy="48" r="20" fill="#18181B" stroke={accent} strokeWidth="3" />
          <path d="M64 38 V48 L71 52" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'lg':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill={accent} opacity="0.15" />
          <rect x="28" y="26" width="68" height="42" rx="6" fill="#18181B" stroke={accent} strokeWidth="2.5" />
          <rect x="33" y="31" width="58" height="32" rx="3" fill={accent} opacity="0.85" />
          <rect x="56" y="68" width="12" height="8" fill="#94A3B8" />
          <rect x="44" y="76" width="36" height="4" rx="2" fill="#64748B" />
        </svg>
      );
    case 'dyson':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill={accent} opacity="0.15" />
          <circle cx="58" cy="38" r="16" fill="#27272A" stroke={accent} strokeWidth="3" />
          <circle cx="58" cy="38" r="7" fill="#FFF" />
          <rect x="52" y="54" width="12" height="24" rx="4" fill={accent} />
          <path d="M80 32 H96 M82 40 H98" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'electrolux':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill={accent} opacity="0.14" />
          <rect x="38" y="24" width="48" height="54" rx="6" fill="#FFF" stroke={accent} strokeWidth="2.5" />
          <circle cx="62" cy="54" r="15" fill={accent} opacity="0.15" stroke={accent} strokeWidth="3" />
          <circle cx="48" cy="33" r="2.5" fill={accent} />
          <rect x="64" y="31" width="14" height="4" rx="2" fill="#38BDF8" />
        </svg>
      );
    case 'nordvpn':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill={accent} opacity="0.16" />
          <path d="M64 18 L92 30 V52 C92 68 78 78 64 82 C50 78 36 68 36 52 V30 Z" fill={accent} />
          <path d="M46 58 L58 40 L66 50 L74 38 L84 58 Z" fill="#FFF" />
        </svg>
      );
    case 'udemy':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill={accent} opacity="0.16" />
          <polygon points="64,22 98,38 64,54 30,38" fill={accent} />
          <path d="M44 46 V62 C44 68 84 68 84 62 V46" fill="#7E22CE" />
          <polygon points="60,34 70,39 60,44" fill="#FFF" />
        </svg>
      );
    case 'adidas':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill={accent} opacity="0.12" />
          <path d="M28 66 L40 46 L50 66 Z" fill={accent} />
          <path d="M48 66 L64 34 L74 66 Z" fill={accent} />
          <path d="M68 66 L88 22 L98 66 Z" fill={accent} />
        </svg>
      );
    case 'nike':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill={accent} opacity="0.16" />
          <path d="M26 64 C26 52, 44 46, 54 34 L72 44 C82 50, 96 52, 96 64 Z" fill="#18181B" />
          <rect x="24" y="64" width="74" height="9" rx="4.5" fill={accent} />
          <path d="M46 52 Q64 60 86 48" fill="none" stroke="#FFF" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'hm':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill={accent} opacity="0.15" />
          <path d="M44 30 L56 24 L68 24 L80 30 L88 46 L76 50 L74 42 V74 H50 V42 L48 50 L36 46 Z" fill={accent} />
          <circle cx="62" cy="30" r="6" fill="#FFF" />
        </svg>
      );
    case 'bitis':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill={accent} opacity="0.16" />
          <path d="M28 62 C30 48, 48 44, 58 34 L76 46 C86 50, 94 54, 94 62 Z" fill={accent} />
          <rect x="26" y="62" width="70" height="10" rx="5" fill="#FBBF24" />
          <path d="M48 48 L66 48" stroke="#FFF" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'jockey':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill={accent} opacity="0.12" />
          <rect x="38" y="28" width="52" height="46" rx="8" fill={accent} />
          <rect x="46" y="36" width="36" height="8" rx="4" fill="#FFF" />
          <line x1="38" y1="54" x2="90" y2="54" stroke="#52525B" strokeWidth="2" />
        </svg>
      );
    case 'pnj':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill={accent} opacity="0.14" />
          <circle cx="64" cy="56" r="18" fill="none" stroke="#F59E0B" strokeWidth="5" />
          <polygon points="64,20 76,30 64,42 52,30" fill="#38BDF8" stroke={accent} strokeWidth="2" />
        </svg>
      );
    case 'dhc':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill={accent} opacity="0.14" />
          <rect x="44" y="34" width="38" height="44" rx="8" fill={accent} />
          <rect x="50" y="22" width="26" height="12" rx="3" fill="#FFF" stroke={accent} strokeWidth="2" />
          <circle cx="63" cy="56" r="10" fill="#FBBF24" />
        </svg>
      );
    case 'thefaceshop':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill={accent} opacity="0.16" />
          <path d="M44 68 C44 40, 68 24, 88 26 C88 48, 72 68, 44 68 Z" fill={accent} />
          <path d="M44 68 L74 38" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'oliveyoung':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill={accent} opacity="0.18" />
          <ellipse cx="64" cy="50" rx="20" ry="26" fill={accent} />
          <ellipse cx="64" cy="50" rx="9" ry="14" fill="#FFF" />
          <circle cx="84" cy="28" r="6" fill="#F43F5E" />
        </svg>
      );
    case 'rohto':
    default:
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full drop-shadow-sm">
          <circle cx="68" cy="48" r="36" fill={accent} opacity="0.16" />
          <rect x="44" y="32" width="36" height="46" rx="10" fill={accent} />
          <rect x="54" y="20" width="16" height="12" rx="3" fill="#FFF" stroke={accent} strokeWidth="2" />
          <circle cx="62" cy="54" r="9" fill="#FACC15" />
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
    <div className="relative px-3.5 mt-3 pb-4 overflow-x-clip">
      {/* Ambient Blurred Mesh Orbs behind glass cards */}
      <div className="pointer-events-none absolute top-12 -left-10 w-48 h-48 rounded-full bg-[#FF9DBE]/22 blur-3xl" />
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
                      {/* Right-to-Left Brand Color Tinted Gradient Spread */}
                      <div
                        style={{
                          background: `linear-gradient(270deg, ${theme.accent}24 0%, ${theme.accent}0D 42%, rgba(255,255,255,0) 78%)`,
                        }}
                        className="pointer-events-none absolute inset-0"
                      />
                      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />

                      {/* Left-Edge Half-Cutoff 2D Vector Art with Slide Parallax */}
                      <div
                        style={{
                          transform: inStack
                            ? `translateY(${stackKind === 'down' ? 6 : -6}px) scale(0.9)`
                            : 'translateY(0px) scale(1)',
                        }}
                        className="pointer-events-none absolute -left-4 top-1 bottom-1 w-[74px] flex items-center justify-center z-10 opacity-95 overflow-hidden"
                      >
                        <BrandVectorArt id={store.id} accent={theme.accent} />
                      </div>

                      {/* Middle-Left Brand Info (clear of left graphic) */}
                      <div className="relative z-10 flex-1 min-w-0 pl-[62px] pr-1.5 py-2.5 flex flex-col justify-between">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span
                            className="w-5 h-5 rounded-md text-white font-medium text-[8.5px] flex items-center justify-center shadow-xs shrink-0"
                            style={{ backgroundColor: store.brandColor }}
                          >
                            {store.shortLabel}
                          </span>
                          <span className="text-[12.5px] font-semibold text-zinc-900 truncate">
                            {store.name}
                          </span>
                        </div>

                        <div>
                          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-white/85 border border-white text-[8px] font-normal text-zinc-600 mb-0.5">
                            <Zap className="w-2 h-2 text-momo-600" />
                            {theme.badgeText}
                          </span>
                          <p className="text-[10.5px] font-normal text-zinc-600 truncate leading-snug">
                            {theme.highlightTitle} • vd{' '}
                            {store.estimatedToastLabel}
                          </p>
                        </div>
                      </div>

                      {/* Right-Edge Huge Italic Cashback % Filling Card Height */}
                      {(() => {
                        const raw = store.cashbackRate;
                        const maxPart = raw.includes('–')
                          ? raw.split('–').pop()!
                          : raw.includes('-')
                            ? raw.split('-').pop()!
                            : raw;
                        const cleanRate = maxPart.replace(/\.00%$/, '%').replace(/(\.\d)0%$/, '$1%');
                        return (
                          <div className="relative z-10 shrink-0 pr-3 pl-1 py-1.5 flex flex-col items-end justify-center text-right">
                            <span className="text-[8.5px] font-medium uppercase tracking-wider text-zinc-500 leading-none mb-0.5">
                              Hoàn đến
                            </span>
                            <span
                              className={`font-bold italic leading-[0.9] tracking-[-0.04em] ${
                                cleanRate.length >= 5
                                  ? 'text-[28px]'
                                  : 'text-[34px]'
                              }`}
                              style={{ color: theme.accent }}
                            >
                              {cleanRate}
                            </span>
                          </div>
                        );
                      })()}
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
