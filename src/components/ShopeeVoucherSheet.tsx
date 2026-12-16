import React, { useState } from 'react';
import { ArrowLeft, Check, HelpCircle } from 'lucide-react';
import { formatVnd } from '../data/mockData';

export interface ShopeeDiscountVoucher {
  id: string;
  brandLabel: string;
  subLabel?: string;
  badgeTop?: string;
  badgeCount?: string;
  percent: number;
  maxDiscount: number;
  minOrder: number;
  usageText: string;
  tag?: string;
  iconStyle: 'shopee' | 'spaylater' | 'promo20' | 'vip';
}

export const DEMO_DISCOUNT_VOUCHERS: ShopeeDiscountVoucher[] = [
  {
    id: 'v-19',
    brandLabel: 'Shopee',
    badgeTop: 'Lựa chọn tốt nhất',
    percent: 19,
    maxDiscount: 59000,
    minOrder: 200000,
    usageText: 'Sắp hết hạn: Còn 6 giờ',
    iconStyle: 'shopee',
  },
  {
    id: 'v-18',
    brandLabel: 'HÀNG QUỐC TẾ',
    badgeCount: 'x3',
    percent: 18,
    maxDiscount: 55000,
    minOrder: 50000,
    usageText: 'Đã dùng 64%',
    iconStyle: 'shopee',
  },
  {
    id: 'v-spay',
    brandLabel: 'SPayLater',
    badgeTop: 'ƯU ĐÃI KHỦNG',
    percent: 20,
    maxDiscount: 50000,
    minOrder: 0,
    tag: 'Mua trước trả sau',
    usageText: 'HSD: 24.12.2026',
    iconStyle: 'spaylater',
  },
  {
    id: 'v-20',
    brandLabel: 'SHOPEE',
    percent: 20,
    maxDiscount: 50000,
    minOrder: 100000,
    usageText: 'Đã dùng 82%',
    iconStyle: 'promo20',
  },
  {
    id: 'v-vip',
    brandLabel: 'SHOPEE',
    badgeCount: 'x10',
    percent: 16,
    maxDiscount: 300000,
    minOrder: 300000,
    usageText: 'HSD: 28.12.2026',
    iconStyle: 'vip',
  },
];

export function computeVoucherDiscount(
  voucher: ShopeeDiscountVoucher | null,
  orderAmount: number
): number {
  if (!voucher || orderAmount < voucher.minOrder) return 0;
  return Math.min(
    voucher.maxDiscount,
    Math.round((orderAmount * voucher.percent) / 100)
  );
}

interface ShopeeVoucherSheetProps {
  open: boolean;
  orderAmount: number;
  shippingFee: number;
  selectedFreeShip: boolean;
  selectedDiscountId: string | null;
  onClose: () => void;
  onApply: (freeShip: boolean, discountId: string | null) => void;
}

export const ShopeeVoucherSheet: React.FC<ShopeeVoucherSheetProps> = ({
  open,
  orderAmount,
  shippingFee,
  selectedFreeShip,
  selectedDiscountId,
  onClose,
  onApply,
}) => {
  const [freeShip, setFreeShip] = useState(selectedFreeShip);
  const [discountId, setDiscountId] = useState<string | null>(selectedDiscountId);
  const [promoCode, setPromoCode] = useState('');

  if (!open) return null;

  const activeVoucher =
    DEMO_DISCOUNT_VOUCHERS.find((v) => v.id === discountId) ?? null;
  const discountValue = computeVoucherDiscount(activeVoucher, orderAmount);
  const freeShipEligible = orderAmount >= 200000;
  const effectiveFreeShip = freeShip && freeShipEligible;
  const selectedCount = (effectiveFreeShip ? 1 : 0) + (discountValue > 0 ? 1 : 0);

  const handleApplyCode = () => {
    const code = promoCode.trim().toUpperCase();
    if (!code) return;
    if (code.includes('VIP') || code.includes('300')) {
      setDiscountId('v-vip');
    } else if (code.includes('SPAY') || code.includes('20')) {
      setDiscountId('v-spay');
    } else {
      setDiscountId('v-19');
    }
    setPromoCode('');
  };

  return (
    <div className="absolute inset-0 z-50 bg-[#F5F5F5] text-zinc-900 flex flex-col animate-fadeIn">
      {/* Header */}
      <header className="bg-white px-3 py-3 flex items-center justify-between border-b border-zinc-200/80 shrink-0">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            aria-label="Quay lại Checkout"
            className="text-[#EE4D2D] p-0.5 active:scale-95 transition"
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={2.2} />
          </button>
          <h2 className="text-[16.5px] font-medium text-zinc-900">
            Chọn Shopee Voucher
          </h2>
        </div>
        <HelpCircle className="w-5 h-5 text-[#EE4D2D]" />
      </header>

      {/* Promo Code Input */}
      <div className="bg-white px-3.5 py-2.5 border-b border-zinc-200/70 flex items-center gap-2 shrink-0">
        <input
          type="text"
          value={promoCode}
          onChange={(e) => setPromoCode(e.target.value)}
          placeholder="Nhập mã để lưu Voucher"
          className="flex-1 min-w-0 bg-[#F5F5F5] border border-zinc-200 rounded px-3 py-1.5 text-[12px] text-zinc-800 placeholder:text-zinc-400 focus:outline-none"
        />
        <button
          type="button"
          onClick={handleApplyCode}
          disabled={!promoCode.trim()}
          className={`px-3.5 py-1.5 rounded text-[12px] font-medium transition ${
            promoCode.trim()
              ? 'bg-[#EE4D2D] text-white'
              : 'bg-zinc-200 text-zinc-400'
          }`}
        >
          Áp dụng
        </button>
      </div>

      {/* Scrollable Voucher List */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-3 space-y-3">
        {/* Free Shipping Section */}
        <div className="space-y-2">
          <p className="text-[12.5px] font-semibold text-zinc-800">
            Ưu đãi phí vận chuyển
          </p>

          <button
            type="button"
            onClick={() => {
              if (freeShipEligible) setFreeShip((v) => !v);
            }}
            className={`relative w-full text-left bg-white rounded-md border shadow-2xs flex overflow-hidden transition ${
              effectiveFreeShip
                ? 'border-[#EE4D2D]/50'
                : 'border-zinc-200/80'
            } ${!freeShipEligible ? 'opacity-60' : ''}`}
          >
            <span className="absolute top-0 right-0 px-1.5 py-0.5 rounded-bl bg-[#EE4D2D] text-white text-[9px] font-semibold">
              Lựa chọn tốt nhất
            </span>

            {/* Left Teal Ticket */}
            <div className="w-24 bg-[#26AA99] text-white flex flex-col items-center justify-center p-2 shrink-0">
              <span className="text-[14px] font-extrabold italic leading-tight text-center">
                FREE
                <br />
                SHIP
              </span>
              <span className="text-[9px] mt-1 text-white/90 text-center">
                Toàn Ngành Hàng
              </span>
            </div>

            {/* Right Info */}
            <div className="flex-1 p-2.5 pr-3 flex items-center justify-between gap-2 min-w-0">
              <div className="min-w-0 space-y-0.5">
                <p className="text-[13px] font-semibold text-zinc-900">
                  Miễn phí vận chuyển
                </p>
                <p className="text-[11px] text-zinc-600">
                  Đơn tối thiểu 200kđ (giảm {formatVnd(shippingFee)})
                </p>
                <div className="w-28 h-1 bg-zinc-200 rounded-full overflow-hidden mt-1">
                  <div className="h-full w-[96%] bg-[#EE4D2D]" />
                </div>
                <p className="text-[10px] text-zinc-400">
                  {freeShipEligible
                    ? 'Đã dùng 96% • Điều kiện'
                    : 'Chưa đạt đơn tối thiểu 200kđ'}
                </p>
              </div>

              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 ${
                  effectiveFreeShip
                    ? 'bg-[#EE4D2D] border-[#EE4D2D] text-white'
                    : 'border-zinc-300 bg-white'
                }`}
              >
                {effectiveFreeShip && <Check className="w-3 h-3" strokeWidth={3} />}
              </span>
            </div>
          </button>
        </div>

        {/* Discount / Coin Vouchers */}
        <div className="space-y-2">
          <p className="text-[12.5px] font-semibold text-zinc-800">
            Mã giảm giá/hoàn Xu
          </p>

          {DEMO_DISCOUNT_VOUCHERS.map((v) => {
            const eligible = orderAmount >= v.minOrder;
            const selected = discountId === v.id && eligible;
            const estSave = computeVoucherDiscount(v, orderAmount);

            return (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  if (!eligible) return;
                  setDiscountId((prev) => (prev === v.id ? null : v.id));
                }}
                className={`relative w-full text-left bg-white rounded-md border shadow-2xs flex overflow-hidden transition ${
                  selected ? 'border-[#EE4D2D]/60' : 'border-zinc-200/80'
                } ${!eligible ? 'opacity-55' : ''}`}
              >
                {v.badgeTop && (
                  <span
                    className={`absolute top-0 ${
                      v.badgeTop === 'ƯU ĐÃI KHỦNG'
                        ? 'left-0 bg-amber-400 text-zinc-900 rounded-br'
                        : 'right-0 bg-[#EE4D2D] text-white rounded-bl'
                    } px-1.5 py-0.5 text-[9px] font-semibold z-10`}
                  >
                    {v.badgeTop}
                  </span>
                )}
                {v.badgeCount && (
                  <span className="absolute top-0 right-0 px-1.5 py-0.5 rounded-bl bg-[#FFF0EC] text-[#EE4D2D] text-[9.5px] font-semibold">
                    {v.badgeCount}
                  </span>
                )}

                {/* Left Orange Ticket */}
                <div className="w-24 bg-[#EE4D2D] text-white flex flex-col items-center justify-center p-2 shrink-0">
                  {v.iconStyle === 'promo20' ? (
                    <span className="px-2 py-0.5 rounded bg-amber-400 text-zinc-900 text-[12px] font-extrabold">
                      -20%
                    </span>
                  ) : v.iconStyle === 'vip' ? (
                    <span className="px-2 py-0.5 rounded bg-amber-300 text-[#B91C1C] text-[12px] font-extrabold">
                      VIP
                    </span>
                  ) : v.iconStyle === 'spaylater' ? (
                    <span className="w-8 h-8 rounded-lg border-2 border-white/90 flex items-center justify-center text-[11px] font-bold">
                      SPay
                    </span>
                  ) : (
                    <span className="w-8 h-8 rounded-lg border-2 border-white/90 flex items-center justify-center text-[15px] font-bold">
                      S
                    </span>
                  )}
                  <span className="text-[9.5px] mt-1 text-white/95 text-center font-medium">
                    {v.brandLabel}
                  </span>
                </div>

                {/* Right Details */}
                <div className="flex-1 p-2.5 pr-3 flex items-center justify-between gap-2 min-w-0">
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-[12.5px] font-semibold text-zinc-900 leading-snug pr-6">
                      Giảm {v.percent}% Giảm tối đa{' '}
                      {Math.round(v.maxDiscount / 1000)}kđ
                    </p>
                    <p className="text-[11px] text-zinc-600">
                      Đơn tối thiểu {Math.round(v.minOrder / 1000)}kđ
                      {eligible && estSave > 0 ? (
                        <span className="text-[#EE4D2D] font-medium">
                          {' '}
                          • Tiết kiệm {formatVnd(estSave)}
                        </span>
                      ) : null}
                    </p>
                    {v.tag && (
                      <span className="inline-block px-1.5 py-0.5 border border-[#EE4D2D]/60 text-[#EE4D2D] text-[9.5px] rounded-xs">
                        {v.tag}
                      </span>
                    )}
                    <p className="text-[10px] text-zinc-400">
                      {eligible
                        ? v.usageText
                        : `Cần thêm ${formatVnd(v.minOrder - orderAmount)}`}
                    </p>
                  </div>

                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 ${
                      selected
                        ? 'bg-[#EE4D2D] border-[#EE4D2D] text-white'
                        : 'border-zinc-300 bg-white'
                    }`}
                  >
                    {selected && <Check className="w-3 h-3" strokeWidth={3} />}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Summary + Confirm */}
      <div className="bg-white border-t border-zinc-200 px-3.5 py-2.5 space-y-2 shrink-0 safe-bottom">
        <div className="text-[11.5px] text-zinc-700 leading-snug">
          <p>{selectedCount} Voucher đã được chọn.</p>
          <p className="text-zinc-600">
            {effectiveFreeShip
              ? 'Đã áp dụng ưu đãi phí vận chuyển'
              : 'Chưa áp dụng ưu đãi phí vận chuyển'}
            {discountValue > 0 && (
              <>
                , giảm{' '}
                <span className="text-[#EE4D2D] font-semibold">
                  -{formatVnd(discountValue)}
                </span>
              </>
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onApply(effectiveFreeShip, discountId)}
          className="w-full py-2.5 rounded bg-[#EE4D2D] hover:bg-[#D73211] text-white text-[13.5px] font-semibold shadow-sm active:scale-[0.99] transition"
        >
          Đồng ý
        </button>
      </div>
    </div>
  );
};
