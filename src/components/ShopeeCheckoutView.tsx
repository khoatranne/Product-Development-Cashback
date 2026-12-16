import React, { useState } from 'react';
import {
  ArrowLeft,
  MapPin,
  ChevronRight,
  CreditCard,
  Truck,
  HelpCircle,
  Ticket,
  Coins,
  Check,
  Wallet,
} from 'lucide-react';
import { ShopeeProduct } from '../types';
import { formatVnd } from '../data/mockData';
import { ShopeeProductVisual } from './ShopeeProductVisual';
import {
  DEMO_DISCOUNT_VOUCHERS,
  ShopeeVoucherSheet,
  computeVoucherDiscount,
} from './ShopeeVoucherSheet';

interface ShopeeCheckoutViewProps {
  product: ShopeeProduct;
  onBack: () => void;
  onPlaceOrder: () => void;
}

export const ShopeeCheckoutView: React.FC<ShopeeCheckoutViewProps> = ({
  product,
  onBack,
  onPlaceOrder,
}) => {
  const [insuranceChecked, setInsuranceChecked] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'spaylater' | 'acb'>(
    'spaylater'
  );
  const [installmentMth, setInstallmentMth] = useState<1 | 2 | 3>(1);
  const [voucherSheetOpen, setVoucherSheetOpen] = useState(false);
  const [freeShipSelected, setFreeShipSelected] = useState(
    product.price >= 200000
  );
  const [selectedDiscountId, setSelectedDiscountId] = useState<string | null>(
    product.price >= 200000 ? 'v-19' : 'v-spay'
  );

  const insurancePrice = 31499;
  const shopVoucherDiscount = 30000;
  const shippingFee = 17000;
  const basePrice = product.price;
  const shippingDiscount =
    freeShipSelected && basePrice >= 200000 ? shippingFee : 0;
  const activePlatformVoucher =
    DEMO_DISCOUNT_VOUCHERS.find((v) => v.id === selectedDiscountId) ?? null;
  const platformVoucherDiscount = computeVoucherDiscount(
    activePlatformVoucher,
    basePrice
  );
  const merchandiseSubtotal = Math.max(
    product.originalPrice,
    basePrice + shopVoucherDiscount
  );
  const shopDiscountAmount = merchandiseSubtotal - basePrice;
  const voucherDiscount = shopDiscountAmount + platformVoucherDiscount;
  const finalTotal = Math.max(
    0,
    basePrice +
      shippingFee -
      shippingDiscount -
      platformVoucherDiscount +
      (insuranceChecked ? insurancePrice : 0)
  );
  const totalSaved = voucherDiscount + shippingDiscount;

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden bg-[#F5F5F5] text-zinc-900">
      {/* Header */}
      <header className="bg-white px-3 py-3 flex items-center gap-3 border-b border-zinc-200/80 shrink-0">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to product"
          className="text-[#EE4D2D] p-0.5 active:scale-95 transition"
        >
          <ArrowLeft className="w-5 h-5" strokeWidth={2.2} />
        </button>
        <h1 className="text-[17px] font-medium text-zinc-900">Checkout</h1>
      </header>

      {/* Scrollable Checkout Body */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-4 space-y-2">
        {/* Address + ID Card Card */}
        <div className="bg-white px-3.5 py-3 space-y-2.5 border-b border-zinc-200/70">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2 min-w-0">
              <MapPin className="w-4 h-4 text-[#EE4D2D] shrink-0 mt-0.5" />
              <div className="text-[12px] leading-snug">
                <p className="font-semibold text-zinc-900">
                  Khoa Trần{' '}
                  <span className="font-normal text-zinc-500">
                    (+84) 962 790 706
                  </span>
                </p>
                <p className="text-zinc-600 mt-0.5">
                  B23.09, New Saigon, Hoàng Anh Gia Lai 3, Hoàng Anh Gia Lai 3
                </p>
                <p className="text-zinc-600">
                  Xã Nhà Bè, Thành phố Hồ Chí Minh
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-zinc-400 shrink-0 mt-2" />
          </div>

          <div className="pt-2.5 border-t border-zinc-100 flex items-center justify-between text-[12px]">
            <span className="inline-flex items-center gap-2 text-zinc-800">
              <CreditCard className="w-4 h-4 text-[#EE4D2D]" />
              ID Card Information
            </span>
            <span className="text-zinc-400 font-medium">+ Input here</span>
          </div>
        </div>

        {/* Product, Insurance, Shop Voucher, Message */}
        <div className="bg-white px-3.5 py-3 space-y-3 border-y border-zinc-200/70">
          {/* Shop Name */}
          <div className="flex items-center gap-1.5">
            <span className="px-1 py-0.5 rounded bg-[#EE4D2D] text-white text-[9px] font-bold">
              Yêu thích
            </span>
            <span className="text-[12.5px] font-semibold text-zinc-900">
              {product.shopName}
            </span>
          </div>

          {/* Product Item Row */}
          <div className="flex items-start gap-2.5">
            <div className="w-16 h-16 rounded-md overflow-hidden border border-zinc-200 shrink-0 bg-zinc-50">
              <ShopeeProductVisual visualKey={product.visualKey} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[12.5px] text-zinc-900 truncate">
                {product.title}
              </p>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="text-[13px] font-semibold text-[#EE4D2D]">
                    {formatVnd(basePrice)}
                  </span>
                  <span className="text-[11px] text-zinc-400 line-through">
                    {formatVnd(merchandiseSubtotal)}
                  </span>
                </div>
                <span className="text-[12px] text-zinc-500">x1</span>
              </div>
            </div>
          </div>

          {/* Electronics Insurance */}
          <label className="flex items-start gap-2.5 bg-zinc-50/90 rounded-lg p-2.5 border border-zinc-200/70 cursor-pointer">
            <input
              type="checkbox"
              checked={insuranceChecked}
              onChange={(e) => setInsuranceChecked(e.target.checked)}
              className="mt-0.5 w-4 h-4 accent-[#EE4D2D] rounded border-zinc-300 shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 text-[12px]">
                <span className="font-medium text-zinc-900">
                  Electronics Insurance
                </span>
                <span className="text-zinc-800 font-medium">
                  {formatVnd(insurancePrice)} x1
                </span>
              </div>
              <p className="text-[10.5px] text-zinc-500 mt-0.5 leading-snug">
                Covers common types of accidental &amp; liquid damage, including
                flood-related damage, r...{' '}
                <span className="text-[#0B69C7]">Learn more</span>
              </p>
            </div>
          </label>

          {/* Shop Voucher */}
          <div className="pt-2 border-t border-zinc-100 flex items-center justify-between text-[12.5px]">
            <span className="text-zinc-800">Shop Voucher</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="px-1.5 py-0.5 border border-[#EE4D2D] text-[#EE4D2D] text-[10.5px] font-medium rounded-xs">
                -30kđ
              </span>
              <ChevronRight className="w-4 h-4 text-zinc-400" />
            </span>
          </div>

          {/* Message */}
          <div className="pt-2.5 border-t border-zinc-100 flex items-center justify-between text-[12.5px]">
            <span className="text-zinc-800">Message</span>
            <span className="inline-flex items-center gap-1 text-zinc-400 text-[12px]">
              Please leave a message
              <ChevronRight className="w-4 h-4" />
            </span>
          </div>
        </div>

        {/* Shipping Option Card */}
        <div className="bg-white px-3.5 py-3 space-y-2.5 border-y border-zinc-200/70">
          <div className="flex items-center justify-between text-[12.5px]">
            <span className="font-medium text-zinc-900">Shipping Option</span>
            <span className="inline-flex items-center gap-0.5 text-zinc-500 text-[12px]">
              View All
              <ChevronRight className="w-4 h-4" />
            </span>
          </div>

          <div className="relative rounded-lg border border-[#26AA99] bg-[#F4FBF9] p-2.5 overflow-hidden">
            <div className="absolute top-0 left-0 w-4 h-4 bg-[#26AA99] rounded-br-md flex items-center justify-center">
              <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
            </div>
            <div className="pl-3 flex items-center justify-between text-[12px]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#26AA99]">
                <Truck className="w-3.5 h-3.5" />
                18 Thg 12 - 19 Thg 12
              </span>
              <span className="inline-flex items-center gap-1.5">
                {shippingDiscount > 0 ? (
                  <>
                    <span className="text-zinc-400 line-through text-[11px]">
                      {formatVnd(shippingFee)}
                    </span>
                    <span className="text-[#26AA99] font-semibold">Free</span>
                  </>
                ) : (
                  <span className="text-zinc-800 font-semibold">
                    {formatVnd(shippingFee)}
                  </span>
                )}
              </span>
            </div>
            <p className="pl-3 text-[12px] text-zinc-800 mt-1">
              Quốc tế Nhanh - Express International
            </p>
            <p className="pl-3 text-[11px] text-zinc-500 mt-0.5 leading-snug">
              Express delivery for orders placed before 2PM, excluding Sundays
              &amp; holidays
            </p>
          </div>

          <div className="space-y-1 text-[11.5px] text-zinc-500">
            <p className="flex items-center gap-1">
              Get up to 15.000đ if order arrives late
              <HelpCircle className="w-3.5 h-3.5 text-zinc-400" />
            </p>
            <p className="flex items-center gap-1">
              Order is eligible for co-check
              <HelpCircle className="w-3.5 h-3.5 text-zinc-400" />
            </p>
          </div>

          <div className="pt-2.5 border-t border-zinc-100 flex items-center justify-between text-[12.5px]">
            <span className="font-medium text-zinc-900">Total 1 Item(s)</span>
            <span className="font-bold text-zinc-900">
              {formatVnd(finalTotal)}
            </span>
          </div>
        </div>

        {/* Shopee Voucher & Coins */}
        <div className="bg-white px-3.5 py-3 space-y-2.5 border-y border-zinc-200/70">
          <button
            type="button"
            onClick={() => setVoucherSheetOpen(true)}
            className="w-full flex items-center justify-between text-[12.5px] active:opacity-80 transition"
          >
            <span className="inline-flex items-center gap-2 text-zinc-800 shrink-0">
              <Ticket className="w-4 h-4 text-[#EE4D2D]" />
              Shopee Voucher
            </span>
            <span className="inline-flex items-center gap-1 min-w-0 justify-end">
              {shippingDiscount > 0 && (
                <span className="px-1.5 py-0.5 border border-[#26AA99] text-[#26AA99] text-[10px] font-medium rounded-xs truncate">
                  Miễn phí vận chuyển
                </span>
              )}
              {platformVoucherDiscount > 0 && (
                <span className="px-1.5 py-0.5 border border-[#EE4D2D] text-[#EE4D2D] text-[10px] font-medium rounded-xs shrink-0">
                  -{formatVnd(platformVoucherDiscount)}
                </span>
              )}
              {shippingDiscount === 0 && platformVoucherDiscount === 0 && (
                <span className="text-zinc-400 text-[11.5px]">
                  Chọn hoặc nhập mã
                </span>
              )}
              <ChevronRight className="w-4 h-4 text-zinc-400 shrink-0" />
            </span>
          </button>

          <div className="pt-2.5 border-t border-zinc-100 flex items-center gap-2 text-[12px] text-zinc-500">
            <Coins className="w-4 h-4 text-amber-500" />
            <span>Coins cannot be redeemed</span>
            <HelpCircle className="w-3.5 h-3.5 text-zinc-400" />
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-white px-3.5 py-3 space-y-3 border-y border-zinc-200/70">
          <div className="flex items-center justify-between text-[12.5px]">
            <span className="font-medium text-zinc-900">Payment Methods</span>
            <span className="inline-flex items-center gap-0.5 text-zinc-500 text-[12px]">
              View All
              <ChevronRight className="w-4 h-4" />
            </span>
          </div>

          <div className="flex items-center gap-2 text-[#EE4D2D] text-[12.5px] font-semibold">
            <Wallet className="w-4 h-4" />
            <span>ShopeePay</span>
          </div>

          {/* SPayLater Option */}
          <div className="space-y-2.5 pl-1">
            <button
              type="button"
              onClick={() => setPaymentMethod('spaylater')}
              className="w-full flex items-center justify-between text-left"
            >
              <span className="text-[12.5px] text-zinc-900">
                SPayLater{' '}
                <span className="text-zinc-500">(5.864.955đ)</span>
              </span>
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                  paymentMethod === 'spaylater'
                    ? 'bg-[#EE4D2D] border-[#EE4D2D] text-white'
                    : 'border-zinc-300'
                }`}
              >
                {paymentMethod === 'spaylater' && (
                  <Check className="w-3 h-3" strokeWidth={3} />
                )}
              </span>
            </button>

            {/* SPayLater Promo Banner */}
            <div className="rounded-lg bg-[#FFF4F0] px-2.5 py-2 flex items-center justify-between gap-2">
              <p className="text-[11px] font-medium text-zinc-800">
                [13-24.12] Hoàn Xu mỗi ngày với SPayLater
              </p>
              <span className="px-2 py-1 rounded bg-[#EE4D2D] text-white text-[11px] font-extrabold shrink-0">
                %
              </span>
            </div>

            {/* Installment Grid */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setPaymentMethod('spaylater');
                  setInstallmentMth(1);
                }}
                className={`relative text-left p-2.5 rounded-lg border transition ${
                  installmentMth === 1
                    ? 'border-[#EE4D2D] bg-white'
                    : 'border-zinc-200 bg-zinc-50/70'
                }`}
              >
                <span className="absolute -top-2 left-2 px-1.5 py-0.5 rounded bg-[#EE4D2D] text-white text-[9px] font-bold">
                  Recommended
                </span>
                <p className="text-[12px] font-semibold text-[#EE4D2D] mt-1">
                  {formatVnd(finalTotal)} x 1 mth
                </p>
                <span className="inline-block mt-1 px-1 py-0.5 border border-[#EE4D2D]/60 text-[#EE4D2D] text-[9.5px] rounded-xs">
                  1% Coin Cashback
                </span>
                <span className="inline-block mt-1 ml-1 px-1 py-0.5 border border-[#EE4D2D]/60 text-[#EE4D2D] text-[9.5px] rounded-xs">
                  0% Interest
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setPaymentMethod('spaylater');
                  setInstallmentMth(2);
                }}
                className={`text-left p-2.5 rounded-lg border transition ${
                  installmentMth === 2
                    ? 'border-[#EE4D2D] bg-white'
                    : 'border-zinc-200 bg-zinc-50/70'
                }`}
              >
                <p className="text-[12px] font-semibold text-zinc-800">
                  {formatVnd(Math.round(finalTotal / 2 + 26600))} x 2 mth
                </p>
                <p className="text-[10px] text-zinc-400 mt-0.5">
                  Incl. đ26.600 fee/month
                </p>
                <span className="inline-block mt-1 px-1 py-0.5 border border-[#EE4D2D]/60 text-[#EE4D2D] text-[9.5px] rounded-xs">
                  1% Coin Cashback
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setPaymentMethod('spaylater');
                  setInstallmentMth(3);
                }}
                className={`text-left p-2.5 rounded-lg border transition ${
                  installmentMth === 3
                    ? 'border-[#EE4D2D] bg-white'
                    : 'border-zinc-200 bg-zinc-50/70'
                }`}
              >
                <p className="text-[12px] font-semibold text-zinc-800">
                  {formatVnd(Math.round(finalTotal / 3 + 26600))} x 3 mth
                </p>
                <p className="text-[10px] text-zinc-400 mt-0.5">
                  Incl. đ26.600 fee/month
                </p>
                <span className="inline-block mt-1 px-1 py-0.5 border border-[#EE4D2D]/60 text-[#EE4D2D] text-[9.5px] rounded-xs">
                  1% Coin Cashback
                </span>
              </button>

              <div className="p-2.5 rounded-lg border border-zinc-200 bg-zinc-50/70 flex items-center justify-between text-[12px] text-zinc-700">
                <span>View More</span>
                <ChevronRight className="w-4 h-4 text-zinc-400" />
              </div>
            </div>
          </div>

          {/* ShopeePay Balance */}
          <div className="pt-2.5 border-t border-zinc-100 flex items-center justify-between text-[12.5px]">
            <span className="inline-flex items-center gap-2 text-zinc-800">
              <Wallet className="w-4 h-4 text-[#EE4D2D]" />
              ShopeePay Balance
            </span>
            <span className="px-3 py-0.5 border border-[#EE4D2D] text-[#EE4D2D] text-[11px] font-medium rounded-xs">
              Top Up
            </span>
          </div>

          {/* ACB */}
          <button
            type="button"
            onClick={() => setPaymentMethod('acb')}
            className="w-full pt-2.5 border-t border-zinc-100 flex items-center justify-between text-[12.5px]"
          >
            <span className="inline-flex items-center gap-2 text-zinc-800">
              <span className="w-5 h-5 rounded-full bg-[#0055A5] text-white text-[8px] font-extrabold flex items-center justify-center">
                ACB
              </span>
              ACB
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="text-zinc-500 text-[12px]">*2187</span>
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                  paymentMethod === 'acb'
                    ? 'bg-[#EE4D2D] border-[#EE4D2D] text-white'
                    : 'border-zinc-300'
                }`}
              >
                {paymentMethod === 'acb' && (
                  <Check className="w-3 h-3" strokeWidth={3} />
                )}
              </span>
            </span>
          </button>
        </div>

        {/* Payment Details */}
        <div className="bg-white px-3.5 py-3 space-y-2 border-y border-zinc-200/70 text-[12px]">
          <p className="text-[13px] font-semibold text-zinc-900">
            Payment Details
          </p>
          <div className="flex justify-between text-zinc-600">
            <span>Merchandise Subtotal</span>
            <span>{formatVnd(merchandiseSubtotal)}</span>
          </div>
          <div className="flex justify-between text-zinc-600">
            <span>Shipping Subtotal</span>
            <span>{formatVnd(shippingFee)}</span>
          </div>
          <div className="flex justify-between text-zinc-600">
            <span>Shipping Discount Subtotal</span>
            <span className="text-[#EE4D2D]">-{formatVnd(shippingDiscount)}</span>
          </div>
          <div className="flex justify-between text-zinc-600">
            <span>Voucher Discount</span>
            <span className="text-[#EE4D2D]">-{formatVnd(voucherDiscount)}</span>
          </div>
          {insuranceChecked && (
            <div className="flex justify-between text-zinc-600">
              <span>Electronics Insurance</span>
              <span>{formatVnd(insurancePrice)}</span>
            </div>
          )}
          <div className="pt-1.5 border-t border-zinc-100 flex justify-between items-start">
            <span className="text-[13px] font-semibold text-zinc-900">
              Total Payment
            </span>
            <div className="text-right">
              <p className="text-[14px] font-bold text-zinc-900">
                {formatVnd(finalTotal)}
              </p>
              <p className="text-[10px] text-zinc-400">Tax included</p>
            </div>
          </div>
        </div>

        {/* Shopee Coins To Be Earned */}
        <div className="bg-white px-3.5 py-3 space-y-1.5 border-y border-zinc-200/70 text-[12px]">
          <div className="flex justify-between font-medium">
            <span className="text-zinc-900">Shopee Coins To Be Earned</span>
            <span className="text-amber-500 font-semibold">+ 1.000 coins</span>
          </div>
          <div className="flex justify-between text-zinc-500">
            <span>SPayLater Earned Coins (1%)</span>
            <span>+ 1.000 coins</span>
          </div>
        </div>

        <p className="px-3.5 text-[11px] text-zinc-500 leading-snug">
          By clicking &apos;Place Order&apos;, you are agreeing to Shopee&apos;s{' '}
          <span className="text-[#0B69C7]">General Transaction Terms</span>
        </p>
      </div>

      {/* Sticky Bottom Checkout Bar */}
      <div className="shrink-0 bg-white border-t border-zinc-200 px-3 py-2 flex items-center justify-end gap-3 safe-bottom">
        <div className="text-right">
          <p className="text-[12px] text-zinc-700">
            Total{' '}
            <span className="text-[15.5px] font-bold text-[#EE4D2D]">
              {formatVnd(finalTotal)}
            </span>
          </p>
          <p className="text-[10.5px] text-zinc-500">
            Saved{' '}
            <span className="text-[#EE4D2D]">{formatVnd(totalSaved)}</span>,{' '}
            <span className="text-amber-500 font-medium">+1.000 coins</span>
          </p>
        </div>
        <button
          type="button"
          onClick={onPlaceOrder}
          className="px-6 py-2.5 rounded-md bg-[#EE4D2D] hover:bg-[#D73211] text-white text-[13.5px] font-semibold shadow-sm active:scale-[0.98] transition"
        >
          Place Order
        </button>
      </div>

      <ShopeeVoucherSheet
        open={voucherSheetOpen}
        orderAmount={basePrice}
        shippingFee={shippingFee}
        selectedFreeShip={freeShipSelected}
        selectedDiscountId={selectedDiscountId}
        onClose={() => setVoucherSheetOpen(false)}
        onApply={(freeShip, discountId) => {
          setFreeShipSelected(freeShip);
          setSelectedDiscountId(discountId);
          setVoucherSheetOpen(false);
        }}
      />
    </div>
  );
};
