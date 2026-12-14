import React, { useState } from 'react';
import {
  ArrowLeft,
  Headphones,
  Home,
  ChevronRight,
  ChevronDown,
  BookOpen,
  ShieldCheck,
  Info,
  Share2,
  Link2,
  Check,
  X,
  Zap,
  PiggyBank,
  Clipboard,
  Store,
  Coins,
  Gift,
} from 'lucide-react';

type SubView = 'menu' | 'guide' | 'shopee-info';
type GuideTab = 'link' | 'brand';

interface InfoSettingsScreenProps {
  hasTuiThanTai: boolean;
  onGoToHub: () => void;
  onBackHome: () => void;
  onOpenShopee: () => void;
}

export const InfoSettingsScreen: React.FC<InfoSettingsScreenProps> = ({
  hasTuiThanTai,
  onGoToHub,
  onBackHome,
  onOpenShopee,
}) => {
  const [subView, setSubView] = useState<SubView>('menu');
  const [guideTab, setGuideTab] = useState<GuideTab>('link');
  const [activeStep, setActiveStep] = useState<1 | 2 | 3 | 4>(1);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  // Settings toggles
  const [fast48hEnabled, setFast48hEnabled] = useState(true);
  const [tuiAutoEnabled, setTuiAutoEnabled] = useState(hasTuiThanTai);
  const [autoClipboardEnabled, setAutoClipboardEnabled] = useState(true);
  const [referralCode, setReferralCode] = useState('');
  const [referralSubmitted, setReferralSubmitted] = useState(false);

  const headerTitle =
    subView === 'guide'
      ? 'Hướng dẫn chi tiết'
      : subView === 'shopee-info'
        ? 'Hoàn tiền Shopee'
        : 'Thông tin & Cài đặt';

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden bg-[#F7F8FA] animate-fadeIn">
      {/* Soft Pink-White Header */}
      <header className="shrink-0 bg-gradient-to-b from-[#FCE7F3] to-white px-3.5 pt-2.5 pb-2 flex items-center justify-between border-b border-pink-100/80 z-10">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => {
              if (subView !== 'menu') {
                setSubView('menu');
              } else {
                onGoToHub();
              }
            }}
            aria-label="Quay lại"
            className="w-8 h-8 rounded-full hover:bg-black/5 flex items-center justify-center text-zinc-900 active:scale-95 transition shrink-0"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={2} />
          </button>
          <h1 className="text-[15.5px] font-semibold tracking-tight text-[#1E1C1C] truncate">
            {headerTitle}
          </h1>
        </div>

        <div className="inline-flex items-center rounded-full bg-white border border-zinc-200/80 px-2 py-1 gap-2 shadow-xs shrink-0">
          <button
            type="button"
            onClick={() => setSubView('guide')}
            aria-label="Hỗ trợ"
            className="text-zinc-700 hover:text-zinc-900"
          >
            <Headphones className="w-3.5 h-3.5" />
          </button>
          <span className="w-px h-3 bg-zinc-300" />
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Về Trang chủ MoMo"
            className="text-zinc-700 hover:text-zinc-900"
          >
            <Home className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* ==================== VIEW 1: GENERAL INFO & SETTINGS MENU ==================== */}
      {subView === 'menu' && (
        <div className="flex-1 overflow-y-auto no-scrollbar p-3.5 pb-28 space-y-4">
          {/* Giới thiệu bạn bè Card (matching screenshot) */}
          <section className="bg-white rounded-3xl border border-zinc-200/80 shadow-xs p-4 space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#ECFDF5] border border-emerald-100 flex items-center justify-center shrink-0">
                <Gift className="w-6 h-6 text-[#F43381]" />
              </div>
              <div className="min-w-0">
                <h2 className="font-signature text-[22px] font-normal text-[#0D9488] leading-tight">
                  Giới thiệu bạn bè
                </h2>
                <p className="text-[11.5px] text-zinc-600 leading-snug mt-0.5">
                  Hãy nhập mã để người giới thiệu của bạn nhận được phần thưởng{' '}
                  <span className="font-semibold text-zinc-900">10.000đ</span> nhé!
                </p>
              </div>
            </div>

            <div className="flex items-stretch gap-2">
              <div className="flex-1 rounded-xl border border-zinc-200 px-3 py-1.5 bg-white focus-within:border-momo-400 transition">
                <label className="block text-[9.5px] text-zinc-400 leading-none mb-0.5">
                  Mã giới thiệu
                </label>
                <input
                  type="text"
                  value={referralCode}
                  onChange={(e) => {
                    setReferralCode(e.target.value);
                    setReferralSubmitted(false);
                  }}
                  placeholder="Nhập mã giới thiệu bạn bè"
                  className="w-full bg-transparent text-[12px] text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
                />
              </div>
              <button
                type="button"
                disabled={!referralCode.trim()}
                onClick={() => setReferralSubmitted(true)}
                className={`px-3.5 rounded-xl text-[12px] font-semibold transition shrink-0 ${
                  referralCode.trim()
                    ? 'bg-[#F43381] text-white active:scale-95'
                    : 'bg-zinc-100 text-zinc-400'
                }`}
              >
                Nhập mã
              </button>
            </div>

            {referralSubmitted && (
              <p className="text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-1.5">
                ✓ Đã áp dụng mã giới thiệu &ldquo;{referralCode.trim()}&rdquo;
              </p>
            )}

            <button
              type="button"
              onClick={() => setSubView('guide')}
              className="w-full py-2 rounded-xl bg-[#FFEFF4] hover:bg-pink-100 text-[#A50064] text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 transition"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Thể lệ</span>
            </button>

            {/* 3-step referral timeline */}
            <div className="grid grid-cols-3 gap-1.5 pt-1 border-t border-dashed border-zinc-200">
              <div className="flex flex-col items-center text-center pt-1.5">
                <span className="w-4 h-4 rounded-full bg-[#F43381] border-2 border-pink-200 flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                </span>
                <span className="text-[10px] font-semibold text-[#A50064] mt-1 leading-tight">
                  Nhập/chép mã giới thiệu
                </span>
              </div>
              <div className="flex flex-col items-center text-center pt-1.5">
                <span className="w-4 h-4 rounded-full bg-zinc-200 text-white flex items-center justify-center">
                  <Check className="w-2.5 h-2.5" strokeWidth={3} />
                </span>
                <span className="text-[10px] text-zinc-600 mt-1 leading-tight">
                  Đặt đơn bất kì với HTMS
                </span>
              </div>
              <div className="flex flex-col items-center text-center pt-1.5">
                <span className="w-4 h-4 rounded-full bg-zinc-200 text-white flex items-center justify-center">
                  <Check className="w-2.5 h-2.5" strokeWidth={3} />
                </span>
                <span className="text-[10px] text-zinc-600 mt-1 leading-tight">
                  Nhận tiền hoàn
                </span>
              </div>
            </div>
          </section>
          {/* Cài đặt hoàn tiền */}
          <section className="space-y-2">
            <h2 className="text-[13px] font-semibold text-zinc-700 px-1">
              Cài đặt hoàn tiền
            </h2>
            <div className="bg-white rounded-2xl border border-zinc-200/80 shadow-xs divide-y divide-zinc-100 overflow-hidden">
              {/* Toggle 1 */}
              <div className="px-3.5 py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-medium text-zinc-900">
                      Hoàn nhanh Shopee trong 48 giờ
                    </p>
                    <p className="text-[10.5px] text-zinc-500 truncate">
                      Tối đa 100.000đ/tháng/Ví
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={fast48hEnabled}
                  onClick={() => setFast48hEnabled((v) => !v)}
                  className={`w-11 h-6 rounded-full p-0.5 transition shrink-0 ${
                    fast48hEnabled ? 'bg-[#22C55E]' : 'bg-zinc-300'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                      fast48hEnabled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Toggle 2 */}
              <div className="px-3.5 py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-momo-50 text-momo-600 flex items-center justify-center shrink-0">
                    <PiggyBank className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-medium text-zinc-900">
                      Hoàn tiền về Túi Thần Tài
                    </p>
                    <p className="text-[10.5px] text-zinc-500 truncate">
                      Tự động sinh lời mỗi ngày
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={tuiAutoEnabled}
                  onClick={() => setTuiAutoEnabled((v) => !v)}
                  className={`w-11 h-6 rounded-full p-0.5 transition shrink-0 ${
                    tuiAutoEnabled ? 'bg-[#22C55E]' : 'bg-zinc-300'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                      tuiAutoEnabled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Toggle 3 */}
              <div className="px-3.5 py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                    <Clipboard className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-medium text-zinc-900">
                      Tự động nhận diện link đã copy
                    </p>
                    <p className="text-[10.5px] text-zinc-500 truncate">
                      Gợi ý dán link ngay khi mở MoMo
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={autoClipboardEnabled}
                  onClick={() => setAutoClipboardEnabled((v) => !v)}
                  className={`w-11 h-6 rounded-full p-0.5 transition shrink-0 ${
                    autoClipboardEnabled ? 'bg-[#22C55E]' : 'bg-zinc-300'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                      autoClipboardEnabled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          </section>

          {/* Thông tin & Hướng dẫn */}
          <section className="space-y-2">
            <h2 className="text-[13px] font-semibold text-zinc-700 px-1">
              Thông tin &amp; Quy định
            </h2>
            <div className="bg-white rounded-2xl border border-zinc-200/80 shadow-xs divide-y divide-zinc-100 overflow-hidden">
              <button
                type="button"
                onClick={() => setSubView('guide')}
                className="w-full px-3.5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-zinc-50 transition"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-pink-50 border border-pink-100 text-[#F43381] flex items-center justify-center shrink-0">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-zinc-900">
                      Hướng dẫn chi tiết
                    </p>
                    <p className="text-[11px] text-zinc-500 truncate">
                      4 bước dán link &amp; mua theo nhãn hàng
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-zinc-400 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => setSubView('shopee-info')}
                className="w-full px-3.5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-zinc-50 transition"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-orange-50 border border-orange-100 text-[#EE4D2D] flex items-center justify-center shrink-0 font-bold text-[12px]">
                    S
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-zinc-900">
                      Hoàn tiền Shopee — Quy định &amp; Mẹo
                    </p>
                    <p className="text-[11px] text-zinc-500 truncate">
                      Điều kiện hợp lệ, ngành hàng ngoại trừ, mẹo ghi nhận
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-zinc-400 shrink-0" />
              </button>
            </div>
          </section>

          {/* Quick Tip */}
          <div className="rounded-2xl bg-[#EEF6FF] border border-sky-100 p-3.5 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#0B69C7] shrink-0 mt-0.5" />
            <p className="text-[11.5px] text-zinc-700 leading-relaxed">
              MoMo bảo vệ giao dịch và hỗ trợ tra soát đơn chưa ghi nhận trong vòng{' '}
              <strong className="font-semibold text-zinc-900">5 – 10 ngày</strong>{' '}
              kể từ ngày đặt hàng.
            </p>
          </div>
        </div>
      )}

      {/* ==================== VIEW 2: SỔ TAY HOÀN (Clean, Shorter 4-Step Guide + FAQs) ==================== */}
      {subView === 'guide' && (
        <div className="flex-1 overflow-y-auto no-scrollbar bg-[#F7F8FA] p-3.5 pb-24 space-y-3.5">
          {/* Top 4-Step Interactive Card */}
          <div className="bg-white rounded-3xl border border-emerald-100/80 shadow-xs overflow-hidden">
            {/* Mint/Teal Gradient Header */}
            <div className="bg-gradient-to-br from-[#ECFDF5] via-[#F0FDF9] to-[#E0F2FE] px-3.5 pt-3.5 pb-2 space-y-2.5">
              <div>
                <p className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0B69C7]">
                  <Info className="w-3.5 h-3.5" />
                  Xem hướng dẫn hoàn tiền
                </p>
                <h2 className="text-[17px] font-bold text-zinc-900 mt-0.5">
                  4 bước nhận{' '}
                  <span className="font-signature text-[21px] text-[#0D9488] font-normal">
                    Tiền hoàn
                  </span>
                </h2>
              </div>

              {/* Segmented Toggle */}
              <div className="bg-white/60 p-1 rounded-xl grid grid-cols-2 gap-1">
                <button
                  type="button"
                  onClick={() => setGuideTab('link')}
                  className={`py-1.5 rounded-lg text-[11.5px] font-semibold transition ${
                    guideTab === 'link'
                      ? 'bg-[#FFEFF4] text-[#F43381] shadow-2xs'
                      : 'text-zinc-600'
                  }`}
                >
                  Dán link sản phẩm
                </button>
                <button
                  type="button"
                  onClick={() => setGuideTab('brand')}
                  className={`py-1.5 rounded-lg text-[11.5px] font-semibold transition ${
                    guideTab === 'brand'
                      ? 'bg-[#FFEFF4] text-[#F43381] shadow-2xs'
                      : 'text-zinc-600'
                  }`}
                >
                  Mua theo nhãn hàng
                </button>
              </div>

              {/* 4 Step Cards Row */}
              <div className="grid grid-cols-4 gap-1.5 pt-1">
                {(
                  [
                    [1, 'Sao chép link sản phẩm', Share2],
                    [2, 'Dán link trên HTMS', Link2],
                    [3, 'Đến sàn & thanh toán', Store],
                    [4, 'Theo dõi & nhận tiền hoàn', Coins],
                  ] as const
                ).map(([num, shortLabel, Icon]) => {
                  const isActive = activeStep === num;
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setActiveStep(num)}
                      className={`p-2 rounded-t-xl flex flex-col items-center text-center gap-1 transition ${
                        isActive
                          ? 'bg-white shadow-xs -mb-2 pb-3'
                          : 'bg-white/65 hover:bg-white/85 rounded-xl mb-0.5'
                      }`}
                    >
                      <span
                        className={`text-[10.5px] font-semibold ${
                          isActive ? 'text-[#0D9488]' : 'text-teal-700/80'
                        }`}
                      >
                        Bước {num}
                      </span>
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                          isActive
                            ? 'bg-pink-50 text-[#F43381]'
                            : 'bg-zinc-100 text-zinc-600'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-[9.5px] text-zinc-700 leading-tight line-clamp-3">
                        {shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Step Detail Panel */}
            <div className="p-3.5 pt-4 space-y-2.5 bg-white">
              {activeStep === 1 && (
                <>
                  <p className="text-[13px] font-semibold text-zinc-900">
                    Bước 1: Sao chép link sản phẩm
                  </p>
                  <p className="text-[11.5px] text-zinc-600 leading-relaxed">
                    Tìm sản phẩm bạn muốn mua trên sàn. Nhấn vào biểu tượng &ldquo;Chia sẻ&rdquo; góc phải màn hình &amp; sao chép đường dẫn.
                  </p>
                  <div className="rounded-xl bg-zinc-50 border border-zinc-200/80 p-2.5 flex items-center justify-between">
                    <span className="text-[11px] text-zinc-500">
                      15:22 • Trang sản phẩm
                    </span>
                    <span className="w-7 h-7 rounded-full bg-zinc-900 text-white flex items-center justify-center ring-2 ring-sky-400">
                      <Share2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </>
              )}

              {activeStep === 2 && (
                <>
                  <p className="text-[13px] font-semibold text-zinc-900">
                    Bước 2: Dán link vào Hoàn tiền mua sắm
                  </p>
                  <p className="text-[11.5px] text-zinc-600 leading-relaxed">
                    Vào Hoàn Tiền Mua Sắm, dán đường dẫn tại &ldquo;Dán link sản phẩm&rdquo;.
                  </p>
                  <div className="rounded-xl bg-pink-50/70 border border-pink-100 p-2">
                    <div className="bg-white rounded-full px-3 py-1.5 border border-pink-200 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500">
                        <Link2 className="w-3.5 h-3.5 text-zinc-400" />
                        Dán link sản phẩm
                      </span>
                      <span className="px-2.5 py-0.5 rounded-lg border border-sky-400 bg-pink-50 text-[#F43381] text-[10.5px] font-semibold">
                        Dán
                      </span>
                    </div>
                  </div>
                </>
              )}

              {activeStep === 3 && (
                <>
                  <p className="text-[13px] font-semibold text-zinc-900">
                    Bước 3: Chuyển đến sàn để thanh toán
                  </p>
                  <p className="text-[11.5px] text-zinc-600 leading-relaxed">
                    Sau khi chuyển sang sàn TMĐT, thêm hàng vào giỏ &amp; hoàn tất thanh toán.
                  </p>
                  <div className="rounded-xl bg-zinc-50 border border-zinc-200/80 p-2.5 space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-zinc-600">
                      <span>Hình thức thanh toán khác - Hoàn trong</span>
                      <span className="font-semibold text-zinc-900">
                        60 ngày
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={onOpenShopee}
                      className="w-full py-2 rounded-xl bg-[#F43381] text-white text-[12px] font-semibold"
                    >
                      Mua ngay
                    </button>
                  </div>
                </>
              )}

              {activeStep === 4 && (
                <>
                  <p className="text-[13px] font-semibold text-zinc-900">
                    Bước 4: Theo dõi &amp; nhận tiền hoàn
                  </p>
                  <p className="text-[11.5px] text-zinc-600 leading-relaxed">
                    Sau khi thanh toán thành công, chờ 1 - 5 ngày đơn hoàn tiền được ghi nhận. Theo dõi trạng thái hoàn tiền tại Lịch sử và nhận tiền hoàn.
                  </p>
                  <div className="rounded-xl bg-zinc-50 border border-zinc-200/80 px-3 py-2 flex items-center justify-between text-[11px]">
                    <span className="text-zinc-500">Trang chủ</span>
                    <span className="text-zinc-500">Thông tin</span>
                    <span className="px-2.5 py-1 rounded-lg border border-sky-400 bg-pink-50 text-[#F43381] font-semibold">
                      Lịch sử hoàn
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Hướng dẫn chung FAQ Card */}
          <div className="bg-white rounded-3xl border border-zinc-200/80 shadow-xs p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-[14.5px] font-semibold text-zinc-900">
                Hướng dẫn chung
              </h3>
              <span className="w-7 h-7 rounded-xl bg-sky-50 text-[#0B69C7] flex items-center justify-center">
                <BookOpen className="w-4 h-4" />
              </span>
            </div>

            <div className="space-y-2">
              {[
                {
                  q: 'Hoàn tiền mua sắm là gì?',
                  a: 'Hoàn tiền mua sắm là tính năng MoMo dành tặng người dùng khi mua sắm tại các sàn thương mại điện tử hoặc thương hiệu liên kết với MoMo. Bạn sẽ được hoàn lại một phần số tiền đã chi tiêu dựa trên tỷ lệ phần trăm của đơn hàng, cộng thêm bên cạnh các ưu đãi khác.',
                },
                {
                  q: 'Mẹo mua sắm nhận hoàn tiền?',
                  a: 'Luôn dán link hoặc bấm Mua ngay từ MoMo khi giỏ hàng trống, thanh toán liền mạch trong cùng phiên và không bấm qua Video/Livestream.',
                },
                {
                  q: 'Tại sao tôi đã mua hàng thành công nhưng không được ghi nhận?',
                  a: 'Đơn hàng cần tối đa 48 giờ để đồng bộ. Ngoài ra, đơn có sản phẩm sẵn trong giỏ từ trước hoặc mua qua Livestream/Video sẽ không được ghi nhận.',
                },
              ].map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-2xl bg-[#F8F9FB] border border-zinc-200/60 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full px-3 py-2.5 flex items-center justify-between gap-2 text-left"
                    >
                      <span className="inline-flex items-center gap-2 text-[12px] font-medium text-zinc-800">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] shrink-0" />
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-zinc-500 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-3.5 pb-3 text-[11.5px] text-zinc-600 leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ==================== VIEW 3: HOÀN TIỀN SHOPEE INFO (Screenshots 3-6) ==================== */}
      {subView === 'shopee-info' && (
        <>
          <div className="flex-1 overflow-y-auto no-scrollbar bg-white pb-28">
            {/* Thông tin hoàn tiền */}
            <div className="p-3.5 space-y-3 border-b-8 border-[#F5F6FA]">
              <h2 className="text-[15px] font-semibold text-zinc-900">
                Thông tin hoàn tiền
              </h2>

              <div className="rounded-2xl border border-zinc-200/80 overflow-hidden shadow-xs">
                <div className="bg-gradient-to-r from-[#FFF8E7] via-[#FFFDF7] to-[#FFF8E7] px-3.5 py-2.5 flex items-center justify-between border-b border-amber-100">
                  <span className="inline-flex items-center gap-2 text-[12.5px] font-medium text-zinc-900">
                    <span className="w-5 h-5 rounded bg-[#EE4D2D] text-white text-[10px] font-bold flex items-center justify-center">
                      S
                    </span>
                    Hoàn nhanh Shopee trong{' '}
                    <span className="text-[#F43381] font-semibold">48 giờ</span>
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={fast48hEnabled}
                    onClick={() => setFast48hEnabled((v) => !v)}
                    className={`w-11 h-6 rounded-full p-0.5 transition shrink-0 ${
                      fast48hEnabled ? 'bg-[#22C55E]' : 'bg-zinc-300'
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                        fast48hEnabled ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                <div className="p-3 bg-white flex items-start gap-2 text-[11.5px] text-zinc-700 leading-relaxed">
                  <Info className="w-4 h-4 text-[#0B69C7] shrink-0 mt-0.5" />
                  <p>
                    Nếu bạn trả hàng hoặc đơn không thành công, hãy đảm bảo số dư
                    ví tương ứng để MoMo tự động thu hồi tiền hoàn trong 7 ngày.{' '}
                    <span className="text-[#0B69C7] font-medium">
                      Xem chi tiết
                    </span>
                  </p>
                </div>

                <div className="px-3.5 py-2.5 bg-[#F4F8FF] border-t border-sky-100 flex items-center justify-between text-[12px] font-medium text-[#0B69C7]">
                  <span>Đơn cần hoàn trả (0)</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>

              <div className="flex items-center justify-between pt-1 text-[13px]">
                <span className="text-zinc-800">Tất cả sản phẩm</span>
                <span className="text-[#16A34A] font-medium">
                  Hoàn đến 30.00%
                </span>
              </div>
            </div>

            {/* Quy định đơn hàng hợp lệ */}
            <div className="p-3.5 space-y-3.5 text-[12px] text-zinc-700 leading-relaxed">
              <h3 className="text-[15px] font-semibold text-zinc-900">
                Quy định đơn hàng hợp lệ
              </h3>

              {[
                {
                  title: '1. Đơn hàng hợp lệ khi:',
                  items: [
                    'Đơn hàng được đặt và thanh toán trên Ứng dụng Shopee.',
                    'Đường liên kết được sao chép từ trang trưng bày sản phẩm (có mục Chat ngay), không áp dụng cho link được sao chép từ Video/Livestream/Flashsale.',
                    'Giỏ hàng trống/không có sản phẩm trước khi thao tác mua.',
                    'Trước khi dán link, cần xóa toàn bộ ứng dụng đang chạy nền trên thiết bị để đảm bảo việc ghi nhận được chính xác.',
                  ],
                },
                {
                  title: '2. Mỗi đơn hàng phải thực hiện riêng biệt:',
                  items: [
                    'Chỉ sử dụng 01 link hoặc 01 lần bấm “Mua ngay” cho 01 đơn hàng sau đó.',
                    'Hệ thống có thể không ghi nhận hoặc từ chối hoàn tiền nếu thực hiện nhiều đơn từ cùng một link hoặc 1 lần bấm.',
                  ],
                },
                {
                  title: '3. Thời gian ghi nhận và cập nhật:',
                  items: [
                    'Đơn hàng hợp lệ sẽ được ghi nhận và hiển thị trong vòng 48 giờ.',
                    'Kết quả hoàn tiền sẽ được cập nhật trong 60 ngày (đơn Unilever, du lịch, vé máy bay có thể lên đến 120 ngày).',
                  ],
                },
                {
                  title: '4. Bonus thương hiệu:',
                  items: [
                    'Bonus thương hiệu sẽ không cố định và thường có ở các Shop Mall. Tùy vào thời điểm, Bonus thương hiệu có thể thay đổi theo từng sản phẩm của shop đó.',
                  ],
                },
                {
                  title: '5. Số tiền hoàn:',
                  items: [
                    'Tối đa 10.400đ/đơn và số tiền thực tế có thể khác với mức hiển thị ban đầu.',
                    'Thưởng thương hiệu (nếu có): theo chính sách của từng thương hiệu.',
                  ],
                },
                {
                  title:
                    '6. Hoàn nhanh 48h tối đa 100.000đ/tháng/Ví, các đơn hoàn sau đó sẽ được chuyển về hoàn bình thường.',
                  items: [],
                },
                {
                  title:
                    '7. MoMo có toàn quyền quyết định đối với kết quả hoàn tiền và mức % hoàn tiền áp dụng cho từng đơn hàng mà không cần thông báo trước.',
                  items: [],
                },
              ].map((sec) => (
                <div key={sec.title} className="space-y-2">
                  <div className="flex items-start gap-2">
                    <span className="w-4 h-4 rounded-full bg-[#22C55E] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5" strokeWidth={3} />
                    </span>
                    <p className="font-semibold text-zinc-900">{sec.title}</p>
                  </div>
                  {sec.items.map((txt) => (
                    <div key={txt} className="flex items-start gap-2">
                      <span className="w-4 h-4 rounded-full bg-[#22C55E] text-white flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5" strokeWidth={3} />
                      </span>
                      <p>{txt}</p>
                    </div>
                  ))}
                </div>
              ))}

              {/* Không ghi nhận đơn hàng */}
              <h3 className="text-[15px] font-semibold text-zinc-900 pt-2">
                Không ghi nhận đơn hàng hoặc từ chối hoàn tiền cho
              </h3>

              {[
                {
                  title: 'Sai nguồn & thao tác:',
                  desc: 'Bấm vào hoặc copy link từ Video/Livestream/Flashsale hoặc giỏ hàng đã có sẵn đồ trước khi bấm từ MoMo sang.',
                },
                {
                  title: 'Gộp chung link:',
                  desc: 'Dùng 1 link sản phẩm để đặt nhiều đơn hàng khác nhau (hệ thống sẽ từ chối hoặc không ghi nhận).',
                },
                {
                  title: 'Ngành hàng ngoại trừ:',
                  desc: 'Không hoàn tiền cho các đơn thuộc Flashsale, Shopee Live/Video, Nạp thẻ & Dịch vụ, Chăm sóc thú cưng, Food delivery, Sở thích & Sưu tầm, Thời trang trẻ em & Trẻ sơ sinh, Voucher & Dịch vụ và Đơn hàng Quốc tế.',
                },
                {
                  title: 'Đơn hàng lỗi/vi phạm:',
                  desc: 'Khách hủy đơn, không nhận hàng, trả hàng hoặc bị Shopee xác định có hành vi gian lận, vi phạm quy định.',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-[#EF4444] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-2.5 h-2.5" strokeWidth={3} />
                  </span>
                  <p>
                    <strong className="font-semibold text-zinc-900">
                      {item.title}
                    </strong>{' '}
                    {item.desc}
                  </p>
                </div>
              ))}

              {/* Mẹo để luôn được ghi nhận */}
              <h3 className="text-[15px] font-semibold text-zinc-900 pt-2">
                Mẹo để luôn được ghi nhận đơn hàng
              </h3>

              {[
                {
                  title: 'Đặt hàng liền mạch:',
                  desc: 'Sau khi bấm "Mua ngay" hoặc dán link, hãy hoàn tất thanh toán ngay lập tức, tránh thoát app hoặc để điện thoại sang màn hình chờ.',
                },
                {
                  title: 'Tránh bấm link khác:',
                  desc: 'Không bấm vào quảng cáo, Video, Livestream hoặc Flash Sale trong lúc đang đặt hàng. Nếu lỡ bấm, hãy quay lại MoMo và bắt đầu dán link lại từ đầu.',
                },
                {
                  title: 'Làm sạch giỏ hàng:',
                  desc: 'Luôn đảm bảo giỏ hàng Shopee trống trước khi dán link. Hệ thống sẽ không ghi nhận nếu sản phẩm đã có sẵn trong giỏ từ trước.',
                },
                {
                  title: 'Tối ưu hóa hoa hồng:',
                  desc: 'Bạn có thể tách các sản phẩm thành nhiều đơn hàng riêng biệt (mỗi đơn một lần dán link) để nhận được mức hoàn tiền tối đa cho từng đơn.',
                },
                {
                  title: 'Thời hạn khiếu nại:',
                  desc: 'MoMo chỉ tiếp nhận hỗ trợ các đơn chưa được ghi nhận trong vòng 5 - 10 ngày kể từ ngày đặt.',
                },
              ].map((tip) => (
                <div key={tip.title} className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-[#22C55E] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5" strokeWidth={3} />
                  </span>
                  <p>
                    <strong className="font-semibold text-zinc-900">
                      {tip.title}
                    </strong>{' '}
                    {tip.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Sticky Mua ngay button above floating nav */}
          <div className="shrink-0 bg-white border-t border-zinc-200 px-4 pt-2.5 pb-16">
            <button
              type="button"
              onClick={onOpenShopee}
              className="w-full py-2.5 rounded-xl bg-[#F43381] hover:bg-[#D82D8B] text-white text-[13.5px] font-semibold shadow-sm active:scale-[0.99] transition"
            >
              Mua ngay
            </button>
          </div>
        </>
      )}
    </div>
  );
};
