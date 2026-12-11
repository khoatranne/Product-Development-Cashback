# MoMo Hoàn Tiền Mua Sắm (HTMS) — Product Overview

## 1. Project Context

- **Product:** MoMo — Hoàn Tiền Mua Sắm (HTMS / Shopping Cashback)
- **Context:** Product Development Final Project (Fall 2026) — Fulbright University Vietnam x MoMo, testing a 3–6 month redesigned HTMS MVP in live user interviews across **iOS Safari** and **Android Chrome** via a single shareable URL.
- **Problem & Anchor Framing** (per `raw/momo-htms-redesign-mvp-features-fixes-rationale.md` & `raw/problem-statement-and-non-goals.md`):
  - **Interview Problem Statement:** *"Người mua sắm online đã từng thử HTMS nhưng không tiếp tục sử dụng vì gặp khó khăn trong việc dự đoán khoản tiết kiệm, phải thực hiện thêm thao tác trong quá trình mua hàng và chưa chắc chắn cashback sẽ được ghi nhận. Vì vậy, HTMS chưa đủ thuận tiện và đáng tin cậy để trở thành một phần trong thói quen mua sắm của họ."*
  - **Non-Goals:** (1) Không tăng tỷ lệ cashback trên mỗi đơn hàng; (2) Không thay đổi hoặc đàm phán chính sách hoa hồng với các sàn TMĐT; (3) Không giải quyết hạn chế thuộc quyền kiểm soát của sàn (livestream, sản phẩm đã nằm trong giỏ hàng); (4) Không cạnh tranh trực tiếp với voucher bằng cách tăng mức giảm giá.
  - **Primary Anchor (#2 — Deal-Hunters & Retention):** 62% of HTMS buyers purchase in only one month and stop (1.23M lapsed users).
  - **Supporting Anchor (#4 — Payout Trust):** Orders wait for confirmation and can fail due to tracking/attribution errors, compounded by a 3-day confirmation silence and a 30–90 day payout window.
  - **Core Thesis:** Users do not churn merely because they are deal-hunters—they churn because a buried entry point, 5+ blocking popups (~30s to shop), exhausting manual app-switching, unpredictable savings, and silent tracking make the first experience feel broken.
- **Solution Guardrails:**
  - **No Cashback Rate Increases:** Focus on dropping user effort to near-zero (~2s time-to-shop) and establishing real-time trust rather than out-paying livestream deals.
  - **Affiliate Tracking Preserved:** Shopee and TikTok Shop require an affiliate tracking link prior to checkout (unlike bank card-linked cashback).
  - **MoMo-Side Feasibility:** All fixes operate within MoMo's frontend, OS integration, and notification layer without requiring e-commerce platforms to alter their 48–72h batch sync APIs.
- **Positioning Shift (Old vs. New HTMS):**
  - *Mental Category:* "Another clunky form of voucher hunting" → **"Effortless, always-on rebate for normal days."**
  - *Effort vs. Reward:* High effort (5+ popups, manual app-switching) → **Near-zero effort (1-tap flow).**
  - *Against Livestreams:* Loses on payout rate → **Wins on convenience** (no waiting for scheduled streams or fighting for limited vouchers).
  - *Trust & Clarity:* Ineligible items + 3-day tracking silence → **Upfront eligibility clarity + instant 2-stage tracking visibility.**

### Official Brief Context & Calibrated Benchmarks
*(Source: `raw/momo-htms-final-project-brief-fall-2026.md`, authored by David Dương · 25/10/2026. Note: All HTMS internal metrics in the brief are calibrated/simulated for training and must not be cited as official MoMo business figures.)*

- **Calibrated Funnel (15M MAU baseline):**
  - **Active MOU:** 474,000 (`3.2%`, 38% next-month retention, avg `1.6` orders/month) — campaign-driven growth (11.11 `+80%`, Tet `-19%`, summer `+26%/+38%/+15%`, flat in T9/26).
  - **Lapsed (bought once, stopped):** 1,230,000 (`8.2%`; 62% of buyers only buy in 1 month).
  - **Aware (never bought):** 5,100,000 (`34%`).
  - **Unaware:** 8,196,000 (`54.6%`).
- **Unit Economics & Market Squeeze:**
  - Cashback per MOU is ~28,000đ/month; 12-month calibrated spend is 86.6Bđ cashback vs. 22.2Bđ commission revenue (`~3.9:1`), making HTMS an acquisition & engagement investment rather than a standalone profit center.
  - Shopee (`57.5%`) + TikTok Shop (`39.6%`) account for `97%` of e-commerce GMV, while Shopee base affiliate commission fell to `0–3.68%` (2025) + `0.98%` fee; typical monthly online spend is `300,000–500,000đ/month`.
- **Ecosystem Advantage & Guiding Thesis:**
  - Real spendable VND in Ví MoMo eliminates "will I actually get paid?" fear and drives `+0.32 USD` future ecosystem spend per `$1` cashback paid (JMR 2018).
  - Closing directive: *"Sản phẩm cashback tốt nhất là sản phẩm sống sót qua ngày nguồn hoa hồng bị cắt."*
- **Regulatory, Evidence & Deliverable Guardrails:**
  - Stay inside MoMo's ecosystem without assuming favorable platform commission changes; respect personal affiliate tax withholding, KYC affiliate, and promotion regulations; substantiate all user-behavior claims with evidence; define and defend a **North Star Metric** and validation report with pre-set success thresholds.
- **Existing Production HTMS Capabilities (Emulated in Prototype):**
  - **Main Search Bar Link Paste (`D-010`):** Users can paste a marketplace product link directly into MoMo's home search bar (`MoMo mới - Trợ thủ Tài chính`); once confirmed, MoMo redirects straight back to Shopee without requiring the user to open the HTMS Hub.
  - **Auto-Payout to Túi Thần Tài (`D-011`):** When a user has **Túi Thần Tài** enabled, confirmed HTMS cashback automatically deposits into Túi Thần Tài rather than sitting separately in Ví MoMo. *(Implication for MVP: users may not notice small payouts mixed into Túi Thần Tài or realize they can paste links in the main search bar.)*

---

## 2. Target Look & Feel

- **Viewport Strategy:**
  - Mobile browsers (iOS Safari / Android Chrome): full-screen edge-to-edge (`100dvh`), safe-area aware.
  - Desktop browsers: centered inside a crisp `390px × 844px` mobile phone frame.
- **Visual System:**
  - MoMo signature pink (`#A50064` primary, `#D82D8B` highlight gradient)
  - Clean white cards on soft neutral surface (`#F5F6F8`), high contrast typography (`Be Vietnam Pro`), natural Vietnamese + English labels where appropriate (e.g., *"Hoàn Tiền Mua Sắm"*, *"Chờ Shopee đối soát (48–72h)"*, *"Thanh toán / Checkout"*).
- **Interviewer Moderation & App Switching:**
  - Slim OS-style top bar featuring a **`MoMo ⇄ Shopee`** segmented app switcher and a collapsible **"Demo"** drawer (`MoMo Home`, `Biên lai`, `HTMS Hub`, `Shopee`, `Lịch sử`, simulated clipboard toggle, **Túi Thần Tài** payout toggle, 48h Fast-Forward, Stage 3 payout trigger, and state reset).

---

## 3. Core Screens & Interactive Flows

### Entry Point: Authentic MoMo Main Menu (`MoMoHomeScreen`)
- Emulates the live MoMo home screen (`raw/ref-momo-home.jpg`): lime-green top header with `"Tìm dịch vụ hoặc dán link Shopee hoàn tiền"` search bar (supporting direct Shopee link pasting via an inline search overlay that confirms and redirects straight back to Shopee without opening HTMS Hub), 4 quick actions, balance card (`Ví MoMo`, `Ví Trả Sau`, `Túi Thần Tài` with live auto-payout balance and a quiet `+... HTMS` / `+... chờ` micro-pill), `Trung Tâm Tài Chính` + `Quản lý chi tiêu` entry into `SpendingInsightSheet` (showing ~42.000đ estimated cashback on recent e-commerce spend), 4×3 primary service grid, **"MoMo đề xuất"** featuring **Hoàn Tiền Mua Sắm** (clean icon without promotional badges), a non-blocking **Home-Level Smart Clipboard Pill** when a Shopee link is in clipboard, and the 5-tab MoMo bottom bar (`MoMo`, `Ưu đãi`, `QR ngân hàng`, `Giao dịch`, `Tôi`).
- Pinning HTMS from the Payment Receipt or `SpendingInsightSheet` adds a **"Ghim"** HTMS shortcut tile directly into the MoMo primary service grid.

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
- **Passive Per-Order Predictability:** Displays realistic blended marketplace rates (`1–4%`, `2–5%`, etc.) paired with concrete per-order VND examples (`vd: ~12.000đ/đơn`) across both marketplaces and direct brands—avoiding promotional widgets or hyped percentages.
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
  - Fires a simulated push notification: *"🎉 Shopee đã xác nhận đơn hàng! +12.400đ đang chờ về Túi Thần Tài."* (or *Ví MoMo* when Túi Thần Tài is toggled off).
  - Advances the card's progress bar to Step 2 with an estimated payout countdown (**30–60 days**) and a **"Báo thiếu đơn"** (Report Missing Order) fallback button.
- **Stage 3 (Auto-Payout to Túi Thần Tài / Ví MoMo via Demo Controls):** Clicking **"Chi trả hoàn tiền về Túi Thần Tài"** (or *Ví*) advances Stage 2 orders to Stage 3, updates the live `Túi Thần Tài` (or `Ví MoMo`) balance on MoMo Home, and fires a payout push notification while keeping *Lịch sử hoàn tiền* a clean, calm ledger.
