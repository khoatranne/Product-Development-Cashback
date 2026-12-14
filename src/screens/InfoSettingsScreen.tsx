import React, { useState } from 'react';
import {
  ArrowLeft,
  Headphones,
  Home,
  ChevronRight,
  BookOpen,
  ShieldCheck,
  Info,
  Share2,
  Link2,
  Check,
  X,
  Lightbulb,
  Zap,
  PiggyBank,
  Clipboard,
  Search,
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

  // Settings toggles
  const [fast48hEnabled, setFast48hEnabled] = useState(true);
  const [tuiAutoEnabled, setTuiAutoEnabled] = useState(hasTuiThanTai);
  const [autoClipboardEnabled, setAutoClipboardEnabled] = useState(true);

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
        <div className="flex-1 overflow-y-auto no-scrollbar p-3.5 pb-24 space-y-4">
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

      {/* ==================== VIEW 2: HƯỚNG DẪN CHI TIẾT (Screenshots 1 & 2) ==================== */}
      {subView === 'guide' && (
        <div className="flex-1 overflow-y-auto no-scrollbar bg-[#F7F8FA] pb-24">
          <div className="bg-white grid grid-cols-2 border-b border-zinc-200 sticky top-0 z-10">
            <button
              type="button"
              onClick={() => setGuideTab('link')}
              className={`py-2.5 text-[12.5px] font-semibold relative transition ${
                guideTab === 'link' ? 'text-[#F43381]' : 'text-zinc-500'
              }`}
            >
              Dán link sản phẩm
              {guideTab === 'link' && (
                <span className="absolute bottom-0 left-4 right-4 h-[2.5px] rounded-full bg-[#F43381]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setGuideTab('brand')}
              className={`py-2.5 text-[12.5px] font-semibold relative transition ${
                guideTab === 'brand' ? 'text-[#F43381]' : 'text-zinc-500'
              }`}
            >
              Mua theo nhãn hàng
              {guideTab === 'brand' && (
                <span className="absolute bottom-0 left-4 right-4 h-[2.5px] rounded-full bg-[#F43381]" />
              )}
            </button>
          </div>

          <div className="p-3.5 space-y-3.5">
            <div className="bg-white rounded-2xl border border-pink-100 p-4 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-[15px] font-semibold text-zinc-900">
                  {guideTab === 'link' ? (
                    <>
                      Hoàn tiền theo{' '}
                      <span className="text-[#F43381]">dán link</span> sản phẩm
                    </>
                  ) : (
                    <>
                      Hoàn tiền theo{' '}
                      <span className="text-[#F43381]">nhãn hàng</span> đối tác
                    </>
                  )}
                </h2>
                <span className="w-8 h-8 rounded-xl bg-pink-50 text-[#F43381] flex items-center justify-center">
                  <BookOpen className="w-4 h-4" />
                </span>
              </div>

              {/* Step 1 */}
              <div className="relative pl-8 space-y-2">
                <span className="absolute left-0 top-0 w-6 h-6 rounded-full bg-pink-50 border border-pink-200 text-[#F43381] text-[11.5px] font-semibold flex items-center justify-center">
                  1
                </span>
                <div className="absolute left-[11px] top-7 bottom-[-16px] w-px bg-pink-100" />
                <p className="text-[13px] font-semibold text-zinc-900">
                  Tìm kiếm sản phẩm trên sàn
                </p>
                <p className="text-[12px] text-zinc-600 leading-relaxed">
                  Chọn sản phẩm muốn mua trên sàn thương mại (Shopee, TikTok Shop,...), nhấn vào biểu tượng &ldquo;Chia sẻ&rdquo;, sao chép link sản phẩm
                </p>
                <div className="rounded-xl bg-zinc-50 border border-zinc-200/80 p-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-800 text-[10px] font-semibold flex items-center justify-center">
                      SP
                    </div>
                    <div>
                      <p className="text-[11.5px] font-medium text-zinc-900">
                        Trang sản phẩm Shopee
                      </p>
                      <p className="text-[10px] text-zinc-500">
                        Chia sẻ → More → MoMo HTMS / Copy Link
                      </p>
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-pink-100 border border-[#F43381] text-[#F43381] flex items-center justify-center">
                    <Share2 className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative pl-8 space-y-2">
                <span className="absolute left-0 top-0 w-6 h-6 rounded-full bg-pink-50 border border-pink-200 text-[#F43381] text-[11.5px] font-semibold flex items-center justify-center">
                  2
                </span>
                <div className="absolute left-[11px] top-7 bottom-[-16px] w-px bg-pink-100" />
                <p className="text-[13px] font-semibold text-zinc-900">
                  Dán link sản phẩm vào MoMo
                </p>
                <p className="text-[12px] text-zinc-600 leading-relaxed">
                  Dán link sản phẩm vào thanh tìm kiếm trang chủ MoMo hoặc trang Hoàn Tiền Mua Sắm
                </p>
                <div className="rounded-xl bg-pink-50/70 border border-pink-100 p-2.5">
                  <div className="bg-white rounded-full px-3 py-1.5 border border-pink-200 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500 truncate">
                      <Link2 className="w-3.5 h-3.5 text-[#F43381]" />
                      Dán link Hoàn Tiền Mua Sắm
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F43381] text-white text-[10.5px] font-medium">
                      Dán
                    </span>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative pl-8 space-y-2">
                <span className="absolute left-0 top-0 w-6 h-6 rounded-full bg-pink-50 border border-pink-200 text-[#F43381] text-[11.5px] font-semibold flex items-center justify-center">
                  3
                </span>
                <div className="absolute left-[11px] top-7 bottom-[-16px] w-px bg-pink-100" />
                <p className="text-[13px] font-semibold text-zinc-900">
                  Thực hiện thanh toán sản phẩm
                </p>
                <p className="text-[12px] text-zinc-600 leading-relaxed">
                  Sau khi dán link, nhấn nút để chuyển đến trang sản phẩm và bắt đầu thực hiện thanh toán.
                </p>
                <div className="rounded-xl bg-zinc-50 border border-zinc-200/80 p-3 text-center space-y-2">
                  <p className="text-[11px] font-semibold text-zinc-800">
                    Đơn hàng sẽ cập nhật trong 48 giờ
                  </p>
                  <p className="text-[10px] text-zinc-500 leading-snug">
                    Không xem video/livestream • Không thêm sẵn vào giỏ hàng trước khi dán link từ MoMo
                  </p>
                  <button
                    type="button"
                    onClick={onOpenShopee}
                    className="mx-auto px-8 py-1.5 rounded-full bg-[#F43381] text-white text-[11.5px] font-semibold"
                  >
                    Tới Shopee
                  </button>
                </div>
                <div className="rounded-xl bg-[#EEF6FF] px-3 py-2 flex items-center gap-2 text-[11px] font-medium text-[#0B69C7]">
                  <Info className="w-4 h-4 shrink-0" />
                  <span>MoMo hoàn với mọi phương thức thanh toán</span>
                </div>
              </div>

              {/* Step 4 */}
              <div className="relative pl-8 space-y-2">
                <span className="absolute left-0 top-0 w-6 h-6 rounded-full bg-[#F43381] text-white text-[11.5px] font-semibold flex items-center justify-center">
                  4
                </span>
                <p className="text-[13px] font-semibold text-zinc-900">
                  Nhận tiền hoàn
                </p>
                <p className="text-[12px] text-zinc-600 leading-relaxed">
                  Đối tác sẽ xử lý và gửi tiền hoàn đến bạn trong từ 48H đến 60 ngày sau khi hoàn tất thanh toán. Chọn Túi Thần Tài làm tài khoản nhận hoàn để tăng X% tiền sinh lời.
                </p>
                <div className="rounded-xl border border-pink-100 bg-pink-50/40 p-3 space-y-1.5 text-[11.5px]">
                  <div className="flex justify-between font-semibold text-zinc-900">
                    <span className="inline-flex items-center gap-1">
                      <Search className="w-3.5 h-3.5 text-[#F43381]" />
                      Tổng tiền hoàn dự kiến
                    </span>
                    <span>1.290.000đ</span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>Tiền chờ xác nhận</span>
                    <span>50.000đ</span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>Tiền đã hoàn</span>
                    <span>1.240.000đ</span>
                  </div>
                  <div className="pt-1.5 border-t border-pink-100 flex items-center justify-between text-[10.5px]">
                    <span className="text-emerald-600 font-medium">
                      ⚡ Hoàn Nhanh 48H
                    </span>
                    <span className="text-[#F43381] font-semibold">
                      Thử ngay
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Tip Card */}
            <div className="rounded-2xl bg-[#EEF6FF] border border-sky-200/80 p-3.5 flex items-start gap-2.5">
              <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-[12.5px] font-semibold text-zinc-900">
                  Mẹo Siêu Hoàn Tiền
                </p>
                <p className="text-[11.5px] text-zinc-700 mt-0.5">
                  Mua theo dán link sản phẩm hoàn nhiều hơn Mua theo đối tác.
                </p>
              </div>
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
