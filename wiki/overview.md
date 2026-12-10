# MoMo Hoàn Tiền Mua Sắm (HTMS) — Product Overview

## 1. Project Context

- **Product:** MoMo — Hoàn Tiền Mua Sắm (HTMS / Shopping Cashback)
- **Context:** University product development project testing a redesigned HTMS MVP in live user interviews across **iOS Safari** and **Android Chrome** via a single shareable URL.
- **Core Goal:** Eliminate friction, popup fatigue, eligibility confusion, and post-purchase tracking anxiety ("Did my cashback actually track?") from the current e-commerce cashback journey.

---

## 2. Target Look & Feel

- **Viewport Strategy:**
  - Mobile browsers (iOS Safari / Android Chrome): full-screen edge-to-edge (`100dvh`), safe-area aware.
  - Desktop browsers: centered inside a crisp `390px × 844px` mobile phone frame.
- **Visual System:**
  - MoMo signature pink (`#A50064` primary, `#D82D8B` highlight gradient)
  - Clean white cards on soft neutral surface (`#F5F6F8`), high contrast typography (`Be Vietnam Pro`), natural Vietnamese + English labels where appropriate (e.g., *"Hoàn Tiền Mua Sắm"*, *"Chờ Shopee đối soát (48–72h)"*, *"Thanh toán / Checkout"*).
- **Interviewer Moderation & App Switching:**
  - Slim OS-style top bar featuring a **`MoMo ⇄ Shopee`** segmented app switcher and a collapsible **"Demo"** drawer (`MoMo Home`, `Biên lai`, `HTMS Hub`, `Shopee`, `Lịch sử`, simulated clipboard toggle, 48h Fast-Forward, and state reset).

---

## 3. Core Screens & Interactive Flows

### Entry Point: Authentic MoMo Main Menu (`MoMoHomeScreen`)
- Emulates the live MoMo home screen (`raw/ref-momo-home.jpg`): lime-green top header with `"MoMo mới - Trợ thủ Tài chính"` search bar, 4 quick actions, balance card (`Ví MoMo`, `Ví Trả Sau`, `Túi Thần Tài`), 4×3 primary service grid, **"MoMo đề xuất"** featuring **Hoàn Tiền Mua Sắm** (which opens the HTMS Hub), and the 5-tab MoMo bottom bar (`MoMo`, `Ưu đãi`, `QR ngân hàng`, `Giao dịch`, `Tôi`).
- Pinning HTMS from the Payment Receipt adds a **"Ghim"** HTMS shortcut tile directly into the MoMo primary service grid.

### Flow 1: Contextual Entry (MoMo Receipt Trigger)
- Accessible from MoMo Home (`Giao dịch` tab or Demo drawer) on a simulated **MoMo Payment Receipt** screen (user just paid a Shopee order via MoMo Wallet).
- Displays a clean, non-blocking 1-tap contextual card (**0 blocking popups**):
  > *"Nhận hoàn tiền cho đơn sau? Ghim HTMS ra màn hình chính"*
- Tapping pins HTMS onto MoMo Home and navigates directly into the **HTMS Hub**.

### Flow 2: 1-Screen HTMS Hub (0 Popups, Clean Hierarchy & Auto-Paste)
- **Dynamic Clipboard Auto-Paste & Bottom Banner:** Copying any Shopee product link (or toggling Demo Controls) automatically pastes that exact product URL into the HTMS Hub link box (`Tự động dán` + 1-tap `Kích hoạt`) and surfaces a non-blocking bottom banner:
  > *"Phát hiện link Shopee: [Product] — Kích hoạt hoàn tiền ngay →"*
- **Static Eligibility Badge (No Scrolling Ticker):** Replaces fast-scrolling tip tickers with a clear, static 1-line warning badge directly above the store grid:
  > *"⚠️ Chỉ áp dụng giỏ hàng thường — Đơn Livestream / Video sẽ không được hoàn tiền."*
- **Separated Store Grid:**
  - **4 Link-Supported Marketplaces:** Shopee, TikTok Shop, Lazada, Tiki — marked with subtle badge *"Hỗ trợ Chia sẻ link"*.
  - **4 Direct Brands:** FPT Shop, Beauty Box, Vascara, Apple — tapping any brand triggers a **0-popup 1.5s Redirect Splash** (*"Đang kích hoạt hoàn tiền... → Đang mở [Brand]"*) and lands on a simulated brand checkout page.

### Flow 3: Pure Shopee App Emulation & Zero Forced App-Switching
- Two-screen Shopee emulation (`raw/ref-shopee-feed.jpg` Shopping Feed + `raw/ref-shopee-pdp.jpg` Product Detail Page) with **zero MoMo UI/popups inside Shopee**. Every item in the feed is searchable, clickable, copyable, and buyable.
- User can either copy a product link (`Chia sẻ → Sao chép liên kết`) and switch to MoMo to test **Auto-Paste**, OR tap **Chia sẻ → MoMo HTMS** (OS Share Extension) to attach cashback directly with an instant **MoMo Overlay Toast**:
  > *"✅ Đã gắn link hoàn tiền! (Ước tính ~[cashback]). Lưu ý: Không áp dụng Livestream."*
- Tapping **Mua cùng Voucher** completes checkout **inside Shopee** and returns to the Shopee Shopping Feed without forcing the user back into MoMo.

### Flow 4: 2-Stage Tracking Confirmation & History (*"Lịch sử hoàn tiền"*)
- **Stage 1 (Immediate upon Checkout):** When cashback is active for the purchased product, an OS-style MoMo push notification banner drops over Shopee (tappable optionally to inspect History), and a new card appears at the top of *Lịch sử hoàn tiền*: **"Đang ghi nhận từ [Store] (Chờ đối soát 48–72h)"** with a 3-step progress bar:
  1. `1. Đã kích hoạt link` (Active)
  2. `2. [Store] xác nhận` (Pending)
  3. `3. Tiền về Ví MoMo`
- **Stage 2 (48h Sync via Demo Controls):** Clicking **"Fast-Forward 48h (Shopee Sync)"** in Demo Controls:
  - Fires a simulated push notification: *"🎉 Shopee đã xác nhận đơn hàng! +12.400đ đang chờ về Ví MoMo."*
  - Advances the card's progress bar to Step 2 with an estimated payout countdown (**30–60 days**) and a **"Báo thiếu đơn"** (Report Missing Order) fallback button.
