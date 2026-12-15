import React, { useEffect, useState } from 'react';
import {
  Link2,
  Clipboard,
  Pin,
  ArrowLeft,
  MoreHorizontal,
  X,
  PiggyBank,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import { LINK_MARKETPLACES, SHOPEE_PRODUCTS, formatVnd } from '../data/mockData';
import { StoreItem, ShopeeProduct } from '../types';
import { BrandHighlightList } from '../components/BrandHighlightList';

interface HubScreenProps {
  isPinned: boolean;
  clipboardProduct: ShopeeProduct | null;
  autoOpenPreview?: boolean;
  onConsumedAutoOpen?: () => void;
  onBuyFromPreview?: (product: ShopeeProduct) => void;
  attachedCount: number;
  onSimulateClipboard: () => void;
  onActivateClipboardBanner: () => void;
  onSelectStore: (store: StoreItem) => void;
  onOpenHistory: () => void;
  pendingCashbackTotal: number;
  confirmedCashbackTotal: number;
  hasTuiThanTai: boolean;
  onBackHome: () => void;
}

interface ParsedShopeePreview {
  url: string;
  title: string;
  price: number;
  cashbackRate: string;
  cashbackAmount: number;
  origin: string;
  matchedProduct: ShopeeProduct;
}

function productToPreview(p: ShopeeProduct, overrideUrl?: string): ParsedShopeePreview {
  const rate = `${((p.cashbackAmount / p.price) * 100).toFixed(1)}%`;
  return {
    url: overrideUrl || p.shortUrl,
    title: p.title,
    price: p.price,
    cashbackRate: rate,
    cashbackAmount: p.cashbackAmount,
    origin: p.location,
    matchedProduct: p,
  };
}

function parseShopeeUrl(
  rawUrl: string,
  clipboardProduct: ShopeeProduct | null
): ParsedShopeePreview {
  const trimmed = rawUrl.trim();
  const normalized = trimmed.startsWith('http') ? trimmed : `https://${trimmed}`;

  if (clipboardProduct && trimmed === clipboardProduct.shortUrl) {
    return productToPreview(clipboardProduct);
  }

  const matched = SHOPEE_PRODUCTS.find((p) => p.shortUrl === trimmed);
  if (matched) {
    return productToPreview(matched);
  }

  if (trimmed.includes('nDXpavaT')) {
    return {
      url: normalized,
      title: 'Sản phẩm Shopee (vn.shp.ee/nDXpavaT)',
      price: 249000,
      cashbackRate: '2.5%',
      cashbackAmount: 6225,
      origin: 'Nước ngoài',
      matchedProduct: {
        ...SHOPEE_PRODUCTS[1],
        id: 'shopee-ndx',
        title: 'Sản phẩm Shopee (vn.shp.ee/nDXpavaT)',
        shortTitle: 'Sản phẩm Shopee (nDXpavaT)',
        price: 249000,
        originalPrice: 299000,
        cashbackAmount: 6225,
        location: 'Nước ngoài',
        shortUrl: normalized,
      },
    };
  }

  try {
    const u = new URL(normalized);
    const slugMatch = u.pathname.match(/^\/(.+?)-i\.\d+\.\d+/);
    if (slugMatch?.[1]) {
      const title = decodeURIComponent(slugMatch[1]).replace(/-/g, ' ');
      return {
        url: normalized,
        title,
        price: 320000,
        cashbackRate: '2.5%',
        cashbackAmount: 8000,
        origin: 'TP. Hồ Chí Minh',
        matchedProduct: {
          ...SHOPEE_PRODUCTS[1],
          id: `shopee-${Date.now()}`,
          title,
          shortTitle: title.slice(0, 36),
          price: 320000,
          originalPrice: 390000,
          cashbackAmount: 8000,
          shortUrl: normalized,
        },
      };
    }
  } catch {
    // Fallback below
  }

  return productToPreview(SHOPEE_PRODUCTS[1], normalized || undefined);
}

export const HubScreen: React.FC<HubScreenProps> = ({
  isPinned,
  clipboardProduct,
  autoOpenPreview,
  onConsumedAutoOpen,
  onBuyFromPreview,
  attachedCount,
  onSimulateClipboard,
  onActivateClipboardBanner,
  onSelectStore,
  onOpenHistory,
  pendingCashbackTotal,
  confirmedCashbackTotal,
  hasTuiThanTai,
  onBackHome,
}) => {
  const clipboardActive = clipboardProduct !== null;
  const [linkInput, setLinkInput] = useState(
    clipboardProduct ? clipboardProduct.shortUrl : ''
  );
  const [linkPreview, setLinkPreview] = useState<ParsedShopeePreview | null>(
    null
  );

  useEffect(() => {
    if (clipboardProduct) {
      setLinkInput(clipboardProduct.shortUrl);
      if (autoOpenPreview) {
        setLinkPreview(productToPreview(clipboardProduct));
        onConsumedAutoOpen?.();
      }
    }
  }, [clipboardProduct, autoOpenPreview, onConsumedAutoOpen]);

  const handlePasteOrCheck = async () => {
    let urlToCheck = linkInput.trim();
    if (!urlToCheck) {
      try {
        const clip = await navigator.clipboard.readText();
        if (clip && clip.trim()) {
          urlToCheck = clip.trim();
        }
      } catch {
        // Clipboard permission denied or unavailable
      }
    }
    if (!urlToCheck) {
      urlToCheck = 'https://vn.shp.ee/nDXpavaT';
      onSimulateClipboard();
    }
    setLinkInput(urlToCheck);
    setLinkPreview(parseShopeeUrl(urlToCheck, clipboardProduct));
  };

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden bg-[#F7F8FA]">
      {/* Top Pink-to-White Wash + Header + Centerpiece Hero Card */}
      <div
        className={`flex-1 overflow-y-auto no-scrollbar ${
          clipboardActive ? 'pb-28' : 'pb-24'
        }`}
      >
        <div className="bg-gradient-to-b from-[#FBD4E5] via-[#FFEFF5] to-[#F7F8FA] pb-3">
          {/* Clean Top Bar sitting on soft pink wash */}
          <header className="px-3.5 pt-2.5 pb-2 flex items-center justify-between">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={onBackHome}
                aria-label="Quay lại Trang chủ MoMo"
                className="w-8 h-8 rounded-full bg-white/85 hover:bg-white text-zinc-800 flex items-center justify-center shadow-xs active:scale-95 transition shrink-0"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={2} />
              </button>
              <div className="flex items-center gap-1.5 min-w-0">
                <h1 className="text-[15.5px] font-semibold tracking-tight text-[#1E1C1C] truncate">
                  Hoàn Tiền Mua Sắm
                </h1>
                {isPinned && (
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-white/80 text-momo-600 text-[9px] font-medium shrink-0">
                    <Pin className="w-2.5 h-2.5" />
                    Ghim
                  </span>
                )}
              </div>
            </div>

            <div className="inline-flex items-center rounded-full bg-white/85 border border-pink-200/60 px-2 py-1 gap-2 shadow-xs shrink-0">
              <MoreHorizontal className="w-3.5 h-3.5 text-zinc-700" />
              <span className="w-px h-3 bg-zinc-300" />
              <button
                type="button"
                onClick={onBackHome}
                aria-label="Đóng mini-app về Trang chủ MoMo"
                className="text-zinc-700 hover:text-zinc-900"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </header>

          {/* Centerpiece Hero Card (Mint-green gradient, left-aligned, calligraphy accent) */}
          <div className="px-3.5 mt-1.5">
            <div className="rounded-3xl bg-gradient-to-br from-[#ECFDF5] via-[#F0FDF9] to-[#E0F2FE] border border-emerald-100/90 shadow-[0_10px_28px_rgba(13,148,136,0.08)] overflow-hidden">
              <div className="relative px-5 pt-6 pb-5 overflow-hidden">
                <div className="relative z-10 flex flex-col items-start text-left">
                  <div className="inline-flex items-center gap-1.5 text-[13px] font-medium text-zinc-700">
                    <span>Số dư</span>
                    <span className="font-signature text-[22px] font-normal text-[#0D9488] leading-none">
                      Tiền hoàn
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-momo-600 text-white text-[8.5px] font-semibold leading-none ml-0.5">
                      mo
                    </span>
                  </div>

                  <p className="mt-2.5 text-[40px] font-bold tracking-[-0.03em] text-[#1E1C1C] leading-none">
                    {formatVnd(confirmedCashbackTotal)}
                  </p>

                  <button
                    type="button"
                    onClick={onOpenHistory}
                    className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 border border-emerald-200/80 text-[11.5px] font-medium text-[#0D9488] active:scale-95 transition"
                  >
                    <span>
                      Đang chờ đối soát: {formatVnd(pendingCashbackTotal)}
                    </span>
                  </button>

                  {/* Greyish Link Entry + Paste Button */}
                  <div className="mt-4 w-full bg-white/85 border border-emerald-100 rounded-2xl p-1.5 flex items-center gap-2 shadow-2xs">
                    <Link2 className="w-4 h-4 text-zinc-400 ml-2 shrink-0" />
                    <input
                      type="text"
                      value={linkInput}
                      onChange={(e) => setLinkInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') void handlePasteOrCheck();
                      }}
                      placeholder="Dán link Shopee (vd: https://vn.shp.ee/...)"
                      className="flex-1 min-w-0 bg-transparent text-[12px] text-zinc-700 placeholder:text-zinc-400 focus:outline-none truncate"
                    />
                    {linkInput && (
                      <button
                        type="button"
                        onClick={() => setLinkInput('')}
                        aria-label="Xóa link"
                        className="text-zinc-400 hover:text-zinc-600 p-0.5 shrink-0"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => void handlePasteOrCheck()}
                      className="py-2 px-3.5 rounded-xl bg-[#A50064] hover:bg-[#810041] text-white text-[12px] font-medium shadow-xs inline-flex items-center justify-center gap-1 active:scale-[0.97] transition shrink-0"
                    >
                      <Clipboard className="w-3.5 h-3.5" />
                      <span>{linkInput.trim() ? 'Kiểm tra' : 'Dán'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Strip */}
              <button
                type="button"
                onClick={onOpenHistory}
                className="w-full px-4 py-2.5 bg-white/75 border-t border-emerald-100/80 flex items-center justify-between gap-2 text-left"
              >
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-normal text-zinc-700 truncate">
                  <PiggyBank className="w-4 h-4 text-[#0D9488] shrink-0" />
                  <span className="truncate">
                    {hasTuiThanTai
                      ? 'Đang tự động sinh lời tại Túi Thần Tài'
                      : 'Thêm tiền lời khi hoàn tiền về Túi'}
                  </span>
                </span>
                <span className="text-[11.5px] font-semibold text-[#F43381] shrink-0">
                  {hasTuiThanTai ? 'Chi tiết' : 'Thử ngay'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {attachedCount > 0 && !clipboardProduct && (
          <div className="px-4 mt-2.5">
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200/80 px-3.5 py-2 text-[11.5px] font-medium text-emerald-800 flex items-center justify-between">
              <span>
                ✅ Đang bật hoàn tiền cho {attachedCount} sản phẩm Shopee
              </span>
              <span className="text-[10px] text-emerald-700 font-semibold">
                Mua là ghi nhận
              </span>
            </div>
          </div>
        )}

        {/* Brand Highlight Multi-Card List (with search & 2D vector art) */}
        <BrandHighlightList onSelectStore={onSelectStore} />
      </div>

      {/* Smart Clipboard Bottom Banner (Non-blocking 1-tap activation) */}
      {clipboardProduct && (
        <div className="absolute bottom-20 left-3 right-3 z-30 animate-slideUp">
          <button
            type="button"
            onClick={onActivateClipboardBanner}
            className="w-full text-left rounded-2xl bg-zinc-900 text-white px-4 py-3 shadow-[0_12px_28px_rgba(0,0,0,0.28)] border border-white/10 flex items-center justify-between gap-3 active:scale-[0.99] transition"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0 animate-pulse" />
              <div className="min-w-0">
                <p className="text-[12px] font-bold leading-snug truncate">
                  Phát hiện link Shopee: {clipboardProduct.shortTitle}
                </p>
                <p className="text-[11px] font-semibold text-emerald-300 mt-0.5">
                  Hoàn {clipboardProduct.estimatedToastLabel} — Kích hoạt hoàn
                  tiền ngay →
                </p>
              </div>
            </div>
          </button>
        </div>
      )}
      {/* Parsed Shopee Link Preview Sheet */}
      {linkPreview && (
        <div
          className="absolute inset-0 z-50 bg-black/45 flex items-end animate-fadeIn"
          onClick={() => setLinkPreview(null)}
        >
          <div
            className="w-full bg-white rounded-t-3xl p-4 pb-6 space-y-3.5 animate-slideUp safe-bottom"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-zinc-900">
                Thông tin link sản phẩm
              </h3>
              <button
                type="button"
                onClick={() => setLinkPreview(null)}
                aria-label="Đóng"
                className="w-7 h-7 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl bg-[#F7F8FA] border border-zinc-200/80 p-3 flex items-start gap-3">
              <div className="w-14 h-14 rounded-xl bg-[#EE4D2D] text-white font-bold text-[15px] flex items-center justify-center shrink-0">
                S
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12.5px] font-semibold text-zinc-900 line-clamp-2">
                  {linkPreview.title}
                </p>
                <div className="mt-1 flex items-center gap-2 flex-wrap">
                  <span className="text-[13px] font-semibold text-[#1E1C1C]">
                    {formatVnd(linkPreview.price)}
                  </span>
                  <span className="text-[11px] font-medium text-[#A50064]">
                    Hoàn ~{formatVnd(linkPreview.cashbackAmount)} (
                    {linkPreview.cashbackRate})
                  </span>
                </div>
                <div className="mt-1.5 flex items-center gap-2 text-[10.5px] text-zinc-500">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-zinc-200 text-zinc-700">
                    <MapPin className="w-3 h-3 text-[#EE4D2D]" />
                    {linkPreview.origin}
                  </span>
                  <span className="truncate font-mono">{linkPreview.url}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                const targetProduct = linkPreview.matchedProduct;
                setLinkPreview(null);
                if (onBuyFromPreview) {
                  onBuyFromPreview(targetProduct);
                } else {
                  onSelectStore(LINK_MARKETPLACES[0]);
                }
              }}
              className="w-full py-2.5 rounded-full bg-[#A50064] hover:bg-[#810041] text-white text-[13px] font-semibold flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition"
            >
              <span>Mua ngay qua MoMo</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
