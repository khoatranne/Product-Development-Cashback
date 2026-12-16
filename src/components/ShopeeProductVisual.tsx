import React from 'react';
import { ShopeeVisualKey } from '../types';

interface ShopeeProductVisualProps {
  visualKey: ShopeeVisualKey;
  size?: 'compact' | 'large';
}

export const ShopeeProductVisual: React.FC<ShopeeProductVisualProps> = ({
  visualKey,
  size = 'compact',
}) => {
  const heightClass = size === 'large' ? 'h-[190px]' : 'h-[126px]';

  if (visualKey === 'shared-tinted') {
    return (
      <div
        className={`w-full ${heightClass} bg-gradient-to-br from-[#FFF3EE] via-[#FFE6DC] to-[#FFD6C4] flex items-center justify-center overflow-hidden`}
      >
        <div className="w-12 h-12 rounded-2xl bg-[#EE4D2D]/15 border border-[#EE4D2D]/20 flex items-center justify-center">
          <span className="text-[#EE4D2D] font-extrabold text-[18px]">S</span>
        </div>
      </div>
    );
  }

  if (visualKey === 'wd-hdd') {
    return (
      <div
        className={`w-full ${heightClass} bg-zinc-100 flex items-center justify-center p-3 overflow-hidden`}
      >
        <svg viewBox="0 0 180 150" className="h-full w-auto drop-shadow-sm">
          <rect
            x="28"
            y="8"
            width="124"
            height="134"
            rx="10"
            fill="#e4e4e7"
            stroke="#a1a1aa"
            strokeWidth="2"
          />
          <rect x="38" y="16" width="104" height="62" rx="4" fill="#fafafa" />
          <text x="46" y="34" fill="#18181b" fontSize="9" fontWeight="800">
            Western Digital
          </text>
          <text x="46" y="50" fill="#18181b" fontSize="14" fontWeight="900">
            18TB / 22TB
          </text>
          <text x="46" y="64" fill="#52525b" fontSize="7" fontWeight="600">
            Ultrastar DC570
          </text>
          <circle cx="90" cy="112" r="22" fill="#d4d4d8" stroke="#71717a" />
          <circle cx="90" cy="112" r="7" fill="#52525b" />
        </svg>
      </div>
    );
  }

  if (visualKey === 'ariel') {
    return (
      <div
        className={`w-full ${heightClass} bg-gradient-to-b from-emerald-50 to-white flex items-center justify-center p-2.5 overflow-hidden`}
      >
        <svg viewBox="0 0 180 150" className="h-full w-auto drop-shadow-sm">
          <text
            x="90"
            y="18"
            textAnchor="middle"
            fill="#047857"
            fontSize="12"
            fontWeight="900"
          >
            ARIEL
          </text>
          <rect x="52" y="24" width="76" height="14" rx="7" fill="#065f46" />
          <text
            x="90"
            y="34"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="7"
            fontWeight="800"
          >
            1 TÚI | 4.1KG
          </text>
          <path
            d="M42 48 L138 48 L146 138 Q90 146 34 138 Z"
            fill="#ecfdf5"
            stroke="#10b981"
            strokeWidth="2"
          />
          <circle cx="90" cy="92" r="24" fill="#10b981" />
          <path
            d="M78 92 Q90 74 102 92 Q90 110 78 92 Z"
            fill="#ffffff"
          />
          <rect x="82" y="42" width="16" height="8" rx="2" fill="#059669" />
        </svg>
      </div>
    );
  }

  if (visualKey === 'nail-kit') {
    return (
      <div
        className={`w-full ${heightClass} bg-gradient-to-br from-emerald-950 via-stone-800 to-stone-900 flex items-center justify-center p-3 overflow-hidden`}
      >
        <svg viewBox="0 0 180 150" className="h-full w-auto drop-shadow-md">
          <rect
            x="24"
            y="16"
            width="132"
            height="118"
            rx="12"
            fill="#3f5e4d"
            stroke="#a7f3d0"
            strokeWidth="1.5"
          />
          <rect x="34" y="24" width="112" height="102" rx="8" fill="#1c2721" />
          {/* Tools silhouettes */}
          <rect x="46" y="38" width="10" height="58" rx="3" fill="#d4d4d8" />
          <rect x="66" y="34" width="12" height="66" rx="3" fill="#e4e4e7" />
          <rect x="88" y="42" width="8" height="56" rx="3" fill="#d4d4d8" />
          <path
            d="M108 38 L120 90 M124 38 L112 90"
            stroke="#e4e4e7"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="110" cy="96" r="7" fill="none" stroke="#e4e4e7" strokeWidth="3" />
          <circle cx="124" cy="96" r="7" fill="none" stroke="#e4e4e7" strokeWidth="3" />
          <text
            x="90"
            y="118"
            textAnchor="middle"
            fill="#a7f3d0"
            fontSize="7.5"
            fontWeight="700"
          >
            MR.GREEN 12 MÓN
          </text>
        </svg>
      </div>
    );
  }

  if (visualKey === 'gao-st25') {
    return (
      <div
        className={`w-full ${heightClass} bg-gradient-to-b from-lime-50 to-emerald-50 flex items-center justify-center p-2.5 overflow-hidden`}
      >
        <svg viewBox="0 0 180 150" className="h-full w-auto drop-shadow-sm">
          <rect
            x="44"
            y="14"
            width="92"
            height="124"
            rx="10"
            fill="#22c55e"
            stroke="#15803d"
            strokeWidth="2"
          />
          <ellipse cx="90" cy="64" rx="32" ry="24" fill="#fef08a" />
          <text
            x="90"
            y="69"
            textAnchor="middle"
            fill="#dc2626"
            fontSize="20"
            fontWeight="900"
          >
            ST25
          </text>
          <rect x="54" y="96" width="72" height="24" rx="4" fill="#ffffff" />
          <text
            x="90"
            y="108"
            textAnchor="middle"
            fill="#15803d"
            fontSize="8"
            fontWeight="900"
          >
            GẠO 10KG
          </text>
          <text
            x="90"
            y="117"
            textAnchor="middle"
            fill="#b91c1c"
            fontSize="6.5"
            fontWeight="700"
          >
            ĐẶC SẢN SÓC TRĂNG
          </text>
        </svg>
      </div>
    );
  }

  if (visualKey === 'natrol') {
    return (
      <div
        className={`w-full ${heightClass} bg-gradient-to-b from-purple-50 to-white flex items-center justify-center p-2.5 overflow-hidden`}
      >
        <svg viewBox="0 0 180 150" className="h-full w-auto drop-shadow-sm">
          <rect x="64" y="14" width="52" height="16" rx="4" fill="#581c87" />
          <rect
            x="52"
            y="30"
            width="76"
            height="106"
            rx="10"
            fill="#6b21a8"
            stroke="#4c1d95"
            strokeWidth="2"
          />
          <rect x="56" y="48" width="68" height="68" rx="4" fill="#ffffff" />
          <text
            x="90"
            y="68"
            textAnchor="middle"
            fill="#581c87"
            fontSize="11"
            fontWeight="900"
          >
            NATROL
          </text>
          <text
            x="90"
            y="84"
            textAnchor="middle"
            fill="#db2777"
            fontSize="12"
            fontWeight="900"
          >
            BIOTIN
          </text>
          <text
            x="90"
            y="100"
            textAnchor="middle"
            fill="#52525b"
            fontSize="7.5"
            fontWeight="700"
          >
            10,000 mcg • 100 Viên
          </text>
        </svg>
      </div>
    );
  }

  // Default: trimui handheld console
  return (
    <div
      className={`w-full ${heightClass} bg-white flex items-center justify-center p-2 overflow-hidden`}
    >
      <svg
        viewBox="0 0 280 210"
        className="h-full w-auto"
        role="img"
        aria-label="Máy chơi game Trimui Brick Game Pro"
      >
        <g transform="translate(115, 32)">
          <rect
            x="0"
            y="0"
            width="104"
            height="160"
            rx="10"
            fill="#1f2024"
            stroke="#374151"
            strokeWidth="1.5"
          />
          <rect x="8" y="6" width="88" height="32" rx="4" fill="#141518" />
          <rect x="18" y="14" width="68" height="12" rx="3" fill="#27272a" />
          <rect x="12" y="46" width="22" height="14" rx="3" fill="#111215" />
          <rect x="70" y="46" width="22" height="14" rx="3" fill="#111215" />
          <rect x="34" y="88" width="36" height="18" rx="2" fill="#2b2d33" />
          <text
            x="52"
            y="100"
            textAnchor="middle"
            fill="#9ca3af"
            fontSize="5"
            fontWeight="700"
          >
            TRIMUI PRO
          </text>
        </g>

        <g transform="translate(36, 10)">
          <rect
            x="0"
            y="0"
            width="116"
            height="186"
            rx="12"
            fill="#18181b"
            stroke="#3f3f46"
            strokeWidth="1.5"
          />
          <rect x="8" y="8" width="100" height="84" rx="6" fill="#09090b" />
          <defs>
            <radialGradient id="screenGlow" cx="50%" cy="60%" r="60%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.65" />
              <stop offset="65%" stopColor="#064e3b" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect
            x="11"
            y="11"
            width="94"
            height="78"
            rx="4"
            fill="url(#screenGlow)"
          />
          <text
            x="58"
            y="34"
            textAnchor="middle"
            fill="#d4d4d8"
            fontSize="6"
            fontWeight="700"
            letterSpacing="0.8"
          >
            TRIMUI • BRICK
          </text>
          <text
            x="58"
            y="49"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="12"
            fontWeight="600"
            letterSpacing="1.2"
          >
            PRO
          </text>

          <path
            d="M28 110 h8 v8 h8 v8 h-8 v8 h-8 v-8 h-8 v-8 h8 z"
            fill="#27272a"
            stroke="#3f3f46"
            strokeWidth="1"
          />
          <circle cx="52" cy="112" r="2.5" fill="#3f3f46" />
          <circle cx="64" cy="112" r="2.5" fill="#3f3f46" />
          <circle cx="88" cy="112" r="4" fill="#27272a" stroke="#52525b" />
          <circle cx="98" cy="120" r="4" fill="#27272a" stroke="#52525b" />
          <circle cx="78" cy="120" r="4" fill="#27272a" stroke="#52525b" />
          <circle cx="88" cy="128" r="4" fill="#27272a" stroke="#52525b" />

          <circle
            cx="32"
            cy="154"
            r="10"
            fill="#27272a"
            stroke="#52525b"
            strokeWidth="1.2"
          />
          <circle cx="32" cy="154" r="6" fill="#18181b" />
          <circle
            cx="84"
            cy="154"
            r="10"
            fill="#27272a"
            stroke="#52525b"
            strokeWidth="1.2"
          />
          <circle cx="84" cy="154" r="6" fill="#18181b" />

          <rect x="46" y="170" width="9" height="3.5" rx="1.5" fill="#3f3f46" />
          <rect x="61" y="170" width="9" height="3.5" rx="1.5" fill="#3f3f46" />
        </g>
      </svg>
    </div>
  );
};
