import React, { useState } from 'react';
import {
  ArrowLeft,
  Share2,
  Search,
  ShoppingCart,
  Star,
  Heart,
  MessageCircle,
  Truck,
  ChevronRight,
  Camera,
  Home,
  Tag,
  ShoppingBag,
  PlaySquare,
  Bell,
  User,
  MapPin,
} from 'lucide-react';
import { ShareSheet } from '../components/ShareSheet';
import { ShopeeProductVisual } from '../components/ShopeeProductVisual';
import { ShopeeCheckoutView } from '../components/ShopeeCheckoutView';
import { SHOPEE_PRODUCTS, formatVnd } from '../data/mockData';
import { ShopeeProduct, ShopeeView } from '../types';

interface ShopeeScreenProps {
  view: ShopeeView;
  selectedProduct: ShopeeProduct;
  showOverlayToast: boolean;
  overlayToastText: string;
  shopeeNativeToast: string | null;
  onDismissToast: () => void;
  onSelectProduct: (product: ShopeeProduct) => void;
  onBackToFeed: () => void;
  onAttachLinkViaMoMo: (product: ShopeeProduct) => void;
  onCopyLinkFromShareSheet: (product: ShopeeProduct) => void;
  onCheckout: (product: ShopeeProduct) => void;
}

export const ShopeeScreen: React.FC<ShopeeScreenProps> = ({
  view,
  selectedProduct,
  showOverlayToast,
  overlayToastText,
  shopeeNativeToast,
  onDismissToast,
  onSelectProduct,
  onBackToFeed,
  onAttachLinkViaMoMo,
  onCopyLinkFromShareSheet,
  onCheckout,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [shareOpen, setShareOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [cartCount, setCartCount] = useState(2);
  const [localToast, setLocalToast] = useState<string | null>(null);

  const showTempLocalToast = (msg: string) => {
    setLocalToast(msg);
    window.setTimeout(() => {
      setLocalToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const filteredProducts = SHOPEE_PRODUCTS.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.trim().toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.shortTitle.toLowerCase().includes(q) ||
      item.shopName.toLowerCase().includes(q)
    );
  });

  const activeNativeToast = localToast ?? shopeeNativeToast;
  const isLiked = likedIds.includes(selectedProduct.id);

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden bg-[#F5F5F5]">
      {/* MoMo OS Share Extension Toast (only after user selects MoMo HTMS in OS Share Sheet) */}
      {showOverlayToast && (
        <div className="absolute top-3 left-3 right-3 z-30 animate-slideDown">
          <div
            role="button"
            tabIndex={0}
            onClick={onDismissToast}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onDismissToast();
            }}
            className="rounded-2xl bg-zinc-900/95 backdrop-blur-md text-white px-3.5 py-3 shadow-2xl border border-momo-500/40 flex items-start gap-2.5 cursor-pointer"
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-momo-600 to-momo-500 flex items-center justify-center text-[10px] font-extrabold shrink-0 mt-0.5">
              MoMo
            </div>
            <p className="text-[12px] font-semibold leading-snug">
              {overlayToastText}
            </p>
          </div>
        </div>
      )}

      {/* Shopee Native Toast (Copy link / Add to cart / Order success) */}
      {activeNativeToast && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 px-4 py-2 rounded-xl bg-zinc-900/90 text-white text-[12px] font-semibold shadow-lg whitespace-nowrap animate-fadeIn">
          {activeNativeToast}
        </div>
      )}

      {/* ================= VIEW 1: SHOPEE SHOPPING FEED (ref-shopee-feed.jpg) ================= */}
      {view === 'feed' && (
        <>
          {/* Shopee Orange Search Header */}
          <div className="bg-[#EE4D2D] px-3 pt-2.5 pb-2.5 flex items-center gap-2.5 shrink-0">
            <div className="flex-1 bg-white rounded-md px-2.5 py-1.5 flex items-center gap-2 shadow-sm">
              <Search className="w-4 h-4 text-zinc-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Bộ Cắt Móng Tay"
                className="w-full text-[12.5px] font-medium text-zinc-900 placeholder:text-[#EE4D2D]/85 focus:outline-none bg-transparent"
              />
              <Camera className="w-4 h-4 text-zinc-400 shrink-0" />
            </div>

            <button
              type="button"
              onClick={() =>
                showTempLocalToast(`Giỏ hàng có ${cartCount} sản phẩm`)
              }
              aria-label="Giỏ hàng Shopee"
              className="relative text-white p-1 shrink-0"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-white text-[#EE4D2D] text-[9px] font-extrabold flex items-center justify-center">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              aria-label="Tin nhắn Shopee"
              className="text-white p-1 shrink-0"
            >
              <MessageCircle className="w-5 h-5" />
            </button>
          </div>

          {/* 2-Column Scrollable Product Grid */}
          <div className="flex-1 overflow-y-auto no-scrollbar p-2">
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-xl p-6 text-center text-[12.5px] text-zinc-500 mt-4">
                Không tìm thấy sản phẩm cho &ldquo;{searchQuery}&rdquo;.{' '}
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-[#EE4D2D] font-bold underline"
                >
                  Xem tất cả
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {filteredProducts.map((product, index) => (
                  <React.Fragment key={product.id}>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="bg-white rounded-lg overflow-hidden border border-zinc-200/70 shadow-[0_1px_2px_rgba(0,0,0,0.04)] text-left flex flex-col justify-between active:scale-[0.985] transition"
                    >
                      <div className="relative">
                        <ShopeeProductVisual
                          visualKey={product.visualKey}
                          size="compact"
                        />
                        {product.discountLabel && (
                          <span className="absolute top-0 right-0 px-1.5 py-0.5 bg-amber-100 text-[#EE4D2D] text-[9.5px] font-extrabold rounded-bl-md">
                            {product.discountLabel}
                          </span>
                        )}
                        {product.promoLabel === 'FREE SHIPPING' && (
                          <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 bg-[#EE4D2D] text-white text-[8.5px] font-extrabold rounded">
                            FREE SHIPPING
                          </span>
                        )}
                      </div>

                      <div className="p-2 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start gap-1">
                            {product.tagLabel && (
                              <span
                                className={`shrink-0 px-1 py-0.5 rounded text-[8px] font-extrabold text-white mt-0.5 ${
                                  product.tagLabel === 'Mall'
                                    ? 'bg-[#D0011B]'
                                    : 'bg-[#EE4D2D]'
                                }`}
                              >
                                {product.tagLabel}
                              </span>
                            )}
                            <p className="text-[11.5px] font-medium text-zinc-900 leading-snug line-clamp-2">
                              {product.shortTitle}
                            </p>
                          </div>

                          {product.promoLabel &&
                            product.promoLabel !== 'FREE SHIPPING' && (
                              <span className="inline-block mt-1 px-1 py-0.5 rounded-sm border border-[#EE4D2D]/50 text-[#EE4D2D] text-[8.5px] font-bold">
                                {product.promoLabel}
                              </span>
                            )}
                        </div>

                        <div className="mt-1.5">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-[13.5px] font-extrabold text-[#EE4D2D]">
                              {formatVnd(product.price)}
                            </span>
                            <span className="text-[9.5px] text-zinc-500 truncate">
                              {product.soldLabel}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 mt-1 text-[9.5px] text-zinc-500">
                            <Truck className="w-2.5 h-2.5 text-teal-600 shrink-0" />
                            <span className="text-teal-700 font-medium truncate">
                              {product.deliveryLabel}
                            </span>
                          </div>
                          <div className="flex items-center gap-0.5 mt-0.5 text-[9px] text-zinc-400">
                            <MapPin className="w-2.5 h-2.5 shrink-0" />
                            <span className="truncate">{product.location}</span>
                          </div>
                        </div>
                      </div>
                    </button>

                    {/* Inline SPayLater Banner Card matching ref-shopee-feed.jpg */}
                    {index === 3 && (
                      <div className="bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 rounded-lg border border-orange-200/80 p-2.5 flex flex-col justify-between">
                        <div>
                          <span className="text-[11px] font-black text-[#EE4D2D]">
                            SPayLater
                          </span>
                          <p className="text-[11px] font-bold text-zinc-800 mt-1 leading-tight">
                            Kích hoạt SPayLater
                          </p>
                          <p className="text-[10px] text-zinc-600 mt-0.5">
                            Nhận voucher đến
                          </p>
                          <p className="text-[14px] font-black text-[#EE4D2D] mt-0.5">
                            150.000Đ
                          </p>
                        </div>
                        <span className="mt-2 inline-block px-2 py-1 rounded bg-[#EE4D2D] text-white text-[9.5px] font-bold text-center">
                          Ưu đãi 12.12
                        </span>
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>

          {/* 6-Tab Authentic Shopee Bottom Bar */}
          <nav className="shrink-0 bg-white border-t border-zinc-200 px-1 pt-1.5 pb-1.5 safe-bottom">
            <div className="grid grid-cols-6 text-center">
              <div className="flex flex-col items-center text-[#EE4D2D]">
                <Home className="w-4 h-4" />
                <span className="text-[9px] font-bold mt-0.5">Home</span>
              </div>
              <div className="flex flex-col items-center text-zinc-500">
                <Tag className="w-4 h-4" />
                <span className="text-[9px] font-medium mt-0.5">Deals</span>
              </div>
              <div className="flex flex-col items-center text-zinc-500">
                <ShoppingBag className="w-4 h-4" />
                <span className="text-[9px] font-medium mt-0.5">Mall</span>
              </div>
              <div className="flex flex-col items-center text-zinc-500">
                <PlaySquare className="w-4 h-4" />
                <span className="text-[9px] font-medium mt-0.5 truncate">
                  Live &amp; Video
                </span>
              </div>
              <div className="relative flex flex-col items-center text-zinc-500">
                <div className="relative">
                  <Bell className="w-4 h-4" />
                  <span className="absolute -top-1 -right-2 px-1 rounded-full bg-[#EE4D2D] text-white text-[8px] font-bold">
                    14
                  </span>
                </div>
                <span className="text-[9px] font-medium mt-0.5">Thông báo</span>
              </div>
              <div className="flex flex-col items-center text-zinc-500">
                <User className="w-4 h-4" />
                <span className="text-[9px] font-medium mt-0.5">Tôi</span>
              </div>
            </div>
          </nav>
        </>
      )}

      {/* ================= VIEW 2: SHOPEE PRODUCT DETAIL PAGE (ref-shopee-pdp.jpg) ================= */}
      {view === 'pdp' && checkoutOpen && (
        <ShopeeCheckoutView
          product={selectedProduct}
          onBack={() => setCheckoutOpen(false)}
          onPlaceOrder={() => {
            setCheckoutOpen(false);
            onCheckout(selectedProduct);
          }}
        />
      )}

      {view === 'pdp' && !checkoutOpen && (
        <>
          {/* Native Shopee PDP Header (100% pure Shopee — no MoMo widgets) */}
          <div className="bg-zinc-700/95 text-white pt-2.5 pb-2.5 px-3 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={onBackToFeed}
                aria-label="Quay lại danh sách sản phẩm Shopee"
                className="w-8 h-8 rounded-full bg-black/25 hover:bg-black/35 text-white flex items-center justify-center active:scale-95 transition shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>

              <div className="w-6 h-6 rounded-full bg-white text-zinc-900 text-[7px] font-black flex items-center justify-center shrink-0">
                {selectedProduct.shopName.slice(0, 3).toUpperCase()}
              </div>
              <span className="text-[12px] font-bold truncate">
                {selectedProduct.shopName}
              </span>
              <span className="px-1.5 py-0.5 rounded bg-white text-zinc-900 text-[9.5px] font-bold shrink-0">
                Shop &gt;
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setShareOpen(true)}
                aria-label="Chia sẻ sản phẩm"
                className="w-8 h-8 rounded-full bg-black/25 hover:bg-black/40 text-white flex items-center justify-center transition active:scale-95"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onBackToFeed}
                aria-label="Tìm kiếm"
                className="w-8 h-8 rounded-full bg-black/25 text-white flex items-center justify-center"
              >
                <Search className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  showTempLocalToast(`Giỏ hàng có ${cartCount} sản phẩm`)
                }
                aria-label="Giỏ hàng"
                className="relative w-8 h-8 rounded-full bg-black/25 text-white flex items-center justify-center"
              >
                <ShoppingCart className="w-4 h-4" />
                <span className="absolute -top-0.5 -right-0.5 min-w-[14px] h-[14px] px-0.5 rounded-full bg-[#EE4D2D] text-white text-[8px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              </button>
            </div>
          </div>

          {/* Product Body */}
          <div className="flex-1 overflow-y-auto no-scrollbar pb-4">
            <div className="relative bg-white border-b border-zinc-200/60">
              <ShopeeProductVisual
                visualKey={selectedProduct.visualKey}
                size="large"
              />
              <span className="absolute bottom-2.5 right-3 px-2 py-0.5 rounded-full bg-zinc-200/90 text-zinc-700 text-[10px] font-semibold">
                1/9
              </span>
            </div>

            {/* Orange Voucher Banner */}
            <div className="bg-[#EE4D2D] text-white px-3.5 py-1.5 flex items-center gap-1.5 text-[12px] font-bold">
              <span className="px-1 py-0.5 rounded bg-white text-[#EE4D2D] text-[9px] font-black leading-none">
                %
              </span>
              <span>Voucher Đặc Biệt dành cho bạn</span>
            </div>

            {/* Price + Rating + Voucher Stack */}
            <div className="bg-white px-3.5 py-3 border-b border-zinc-200/70">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[20px] font-extrabold text-[#EE4D2D] tracking-tight">
                    {formatVnd(selectedProduct.price)}
                  </span>
                  <span className="text-[11px] font-semibold text-[#EE4D2D]/85">
                    After Voucher
                  </span>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-zinc-600 shrink-0">
                  <span className="inline-flex items-center gap-0.5 font-semibold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {selectedProduct.rating}
                  </span>
                  <span className="text-zinc-300">|</span>
                  <span>{selectedProduct.soldLabel}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setLikedIds((prev) =>
                        prev.includes(selectedProduct.id)
                          ? prev.filter((id) => id !== selectedProduct.id)
                          : [...prev, selectedProduct.id]
                      )
                    }
                    aria-label="Yêu thích"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isLiked
                          ? 'fill-[#EE4D2D] text-[#EE4D2D]'
                          : 'text-zinc-400'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Voucher tags */}
              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                <span className="px-1.5 py-0.5 rounded bg-[#EE4D2D] text-white text-[10px] font-bold">
                  Giảm giá sẽ kết thúc sau 1 giờ
                </span>
                {selectedProduct.discountLabel && (
                  <span className="px-1.5 py-0.5 rounded border border-[#EE4D2D]/60 text-[#EE4D2D] text-[10px] font-bold bg-orange-50">
                    {selectedProduct.discountLabel}
                  </span>
                )}
              </div>

              {/* Delivery row */}
              <div className="flex items-center gap-1.5 mt-2 text-[11.5px] font-medium text-teal-700">
                <Truck className="w-3.5 h-3.5 shrink-0" />
                <span>{selectedProduct.deliveryLabel}</span>
              </div>

              {/* Product Title */}
              <div className="flex items-start justify-between gap-2 mt-2">
                <h1 className="text-[13px] font-semibold text-zinc-900 leading-snug">
                  {selectedProduct.title}
                </h1>
                <ChevronRight className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
              </div>

              {/* Countdown row */}
              <div className="mt-2.5 pt-2.5 border-t border-zinc-100 flex items-center justify-between">
                <span className="text-[11.5px] font-bold text-[#EE4D2D]">
                  % Flash Sale đang diễn ra
                </span>
                <div className="flex items-center gap-1 text-[10px] font-bold text-white">
                  <span className="px-1.5 py-0.5 rounded bg-zinc-900">00</span>
                  <span className="text-zinc-700">:</span>
                  <span className="px-1.5 py-0.5 rounded bg-zinc-900">59</span>
                  <span className="text-zinc-700">:</span>
                  <span className="px-1.5 py-0.5 rounded bg-zinc-900">53</span>
                </div>
              </div>
            </div>

            {/* Authentic Shopee Shop & Spec Details */}
            <div className="bg-white mt-2 px-3.5 py-3 border-y border-zinc-200/70 space-y-2">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-bold text-zinc-900">
                  {selectedProduct.shopName}
                </span>
                <span className="text-[11px] text-zinc-500">
                  {selectedProduct.location}
                </span>
              </div>
              <p className="text-[11.5px] text-zinc-600 leading-relaxed">
                Đảm bảo chính hãng • Trả hàng miễn phí trong 15 ngày • Hỗ trợ
                thanh toán Ví MoMo &amp; SPayLater.
              </p>
            </div>
          </div>

          {/* Shopee Bottom Bar */}
          <div className="shrink-0 bg-white border-t border-zinc-200 px-3 py-2 flex items-center gap-2 safe-bottom">
            <button
              type="button"
              onClick={() => showTempLocalToast('Đã mở hộp thoại Chat với Shop')}
              aria-label="Chat ngay"
              className="w-11 h-10 rounded-lg border border-zinc-200 flex items-center justify-center text-[#EE4D2D] shrink-0"
            >
              <MessageCircle className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => {
                setCartCount((c) => c + 1);
                showTempLocalToast('Đã thêm vào giỏ hàng');
              }}
              aria-label="Thêm vào giỏ"
              className="w-11 h-10 rounded-lg border border-zinc-200 flex items-center justify-center text-[#EE4D2D] shrink-0"
            >
              <ShoppingCart className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setCheckoutOpen(true)}
              className="flex-1 py-1.5 px-3 rounded-lg bg-[#EE4D2D] hover:bg-[#D73211] text-white flex flex-col items-center justify-center shadow-sm active:scale-[0.99] transition"
            >
              <span className="text-[11.5px] font-bold leading-tight">
                Mua cùng Voucher
              </span>
              <span className="text-[12.5px] font-extrabold leading-tight">
                {formatVnd(selectedProduct.price)}
              </span>
            </button>
          </div>

          {/* OS-style Bottom Share Sheet */}
          <ShareSheet
            open={shareOpen}
            onClose={() => setShareOpen(false)}
            productTitle={selectedProduct.title}
            productUrl={selectedProduct.shortUrl}
            onSelectMoMo={() => {
              setShareOpen(false);
              onAttachLinkViaMoMo(selectedProduct);
            }}
            onCopyLink={() => {
              setShareOpen(false);
              onCopyLinkFromShareSheet(selectedProduct);
              showTempLocalToast('Đã sao chép liên kết');
            }}
          />
        </>
      )}
    </div>
  );
};
