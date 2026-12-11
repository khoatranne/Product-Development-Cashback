# Product & UX Decision Log (`wiki/decisions.md`)

Structured decision records for the **MoMo HTMS Redesign MVP**. Kept synchronized with `src/` and updated whenever user interviews in `wiki/interviews/` or briefs in `raw/` validate, refine, or contradict assumptions.

**Primary Spec Source:** `raw/momo-htms-redesign-mvp-features-fixes-rationale.md` (Features #1–#6 map to `D-002`–`D-007`).

---

### `D-001` — Dual Mobile Edge-to-Edge & Desktop `390×844` Frame
- **Status:** Implemented (Refined)
- **Decision:** Render full-screen edge-to-edge (`100vh` fallback + `100dvh`) on mobile viewports (`< 640px`) and center inside a `390px × 844px` mobile phone frame on desktop (`>= 640px`). Constrain all overlays, drawers, sheets, and banners to `absolute` positioning inside the frame container rather than viewport `fixed`, and configure `base: './'` in `vite.config.ts` for portable static hosting.
- **Rationale:** Ensures a single shareable URL works identically across iOS Safari, Android Chrome, and in-app WebViews (avoiding zero-height collapse) as well as remote desktop screen-shares.
- **Hypothesis to Test:** Interviewees on both iOS Safari and Android Chrome perceive the prototype as a native app without browser chrome interference.
- **Codebase Touchpoints:** `src/components/PhoneFrame.tsx`, `src/index.css`, `index.html`, `vite.config.ts`

---

### `D-002` — Contextual MoMo Receipt Entry (0 Blocking Popups)
- **Status:** Implemented (Refined)
- **Decision:** Accessible from MoMo Home (`Giao dịch` / Demo Controls), surface a non-blocking 1-tap card (*"Nhận hoàn tiền cho đơn sau? Ghim HTMS ra màn hình chính"*) on the simulated MoMo Payment Receipt instead of an interstitial modal. Tapping pins HTMS into MoMo Home's primary service grid and opens the HTMS Hub.
- **Rationale:** Captures high-intent e-commerce payers right after checkout when wallet trust is highest, without interrupting transaction confirmation or fighting for permanent #1 home screen real estate, while solving HTMS's buried discovery in MoMo's main functions menu (`raw/momo-htms-redesign-mvp-features-fixes-rationale.md`, Fix #1).
- **Hypothesis to Test:** Users notice and understand the contextual pin prompt on the receipt without feeling spammed, and notice the pinned tile on MoMo Home.
- **Codebase Touchpoints:** `src/screens/ReceiptScreen.tsx`, `src/screens/MoMoHomeScreen.tsx`, `src/components/MoMoHomeBottomNav.tsx`

---

### `D-003` — Dynamic Clipboard Auto-Paste & Non-Blocking Bottom Banner
- **Status:** Implemented (Refined)
- **Decision:** When a user copies any Shopee product link (via `Chia sẻ → Sao chép liên kết` in Shopee or Demo Controls), automatically paste that specific product's URL into the HTMS Hub link bar with a `Tự động dán` badge + 1-tap `Kích hoạt` button, and slide up a non-blocking bottom banner (*"Phát hiện link Shopee: [Product] — Kích hoạt hoàn tiền ngay →"*).
- **Rationale:** Replaces 5+ blocking popups (~30s to shop) with a popup-free 1-screen hub (~2s to shop) and tests real copy-paste friction with dynamic product data instead of a static placeholder, while preserving store browsing if the clipboard link was unintentional (`raw/momo-htms-redesign-mvp-features-fixes-rationale.md`, Fixes #2 & #4).
- **Hypothesis to Test:** Interviewees notice the auto-pasted link immediately upon opening MoMo HTMS Hub and trust 1-tap activation.
- **Codebase Touchpoints:** `src/screens/HubScreen.tsx`, `src/components/DemoControls.tsx`, `src/App.tsx`, `src/data/mockData.ts`

---

### `D-004` — Static 1-Line Eligibility Warning Badge
- **Status:** Implemented
- **Decision:** Replace fast-scrolling marquee/ticker tips with a static 1-line warning badge placed right above the store grid: *"⚠️ Chỉ áp dụng giỏ hàng thường — Đơn Livestream / Video sẽ không được hoàn tiền."*
- **Rationale:** Fast-scrolling tickers are frequently ignored or unreadable on mobile, leading to invalid livestream/video orders and user distrust when cashback fails; moving it to a static 1-line badge at the moment of action repositions HTMS as an effortless everyday rebate rather than a livestream competitor (`raw/momo-htms-redesign-mvp-features-fixes-rationale.md`, Fix #3).
- **Hypothesis to Test:** Users can accurately recall after browsing that Livestream/Video orders do not earn cashback.
- **Codebase Touchpoints:** `src/screens/HubScreen.tsx`

---

### `D-005` — Separated Store Grid & 0-Popup 1.5s Redirect Splash
- **Status:** Implemented
- **Decision:** Split the store grid into **4 Link-Supported Marketplaces** (Shopee, TikTok Shop, Lazada, Tiki with *"Hỗ trợ Chia sẻ link"* badge) and **Direct Brands** (FPT Shop, Beauty Box, Vascara, Apple). Tapping any direct brand (or non-Shopee marketplace) triggers a 0-popup 1.5s Redirect Splash (*"Đang kích hoạt hoàn tiền... → Đang mở [Brand]"*) leading directly to the simulated brand checkout page.
- **Rationale:** Clarifies the mental model difference between link-supported marketplaces (4 sites) and direct brand affiliate redirects (eliminating dead ends in the paste box) while reassuring users that tracking is active during handoff (`raw/momo-htms-redesign-mvp-features-fixes-rationale.md`, Fix #5).
- **Hypothesis to Test:** Users understand why marketplaces have a share-link badge and feel confident during the 1.5s splash transition.
- **Codebase Touchpoints:** `src/screens/HubScreen.tsx`, `src/components/RedirectSplash.tsx`, `src/screens/BrandCheckoutScreen.tsx`, `src/data/mockData.ts`

---

### `D-006` — Pure Untouched Shopee Emulation & OS Share Extension Only
- **Status:** Implemented (Refined)
- **Decision:** Emulate a full 2-view Shopee app (`raw/ref-shopee-feed.jpg` clickable/searchable 6-product shopping feed + `raw/ref-shopee-pdp.jpg` product detail page) with **zero MoMo UI, coaching popups, or back-to-MoMo overlays inside Shopee**. MoMo touches only OS-level surfaces: the OS Share Sheet (`MoMo HTMS` Share Extension + `Sao chép liên kết`) and the OS Share Extension confirmation toast when `MoMo HTMS` is selected.
- **Rationale:** Product scope is strictly limited to MoMo's own ecosystem (MoMo-side feasibility without requiring Shopee/TikTok to change APIs); embedding custom hints or buttons inside Shopee is unrealistic and biases usability testing (`raw/momo-htms-redesign-mvp-features-fixes-rationale.md`, Fix #4).
- **Hypothesis to Test:** Without in-Shopee MoMo prompts, users naturally either copy a link and open MoMo (triggering Auto-Paste) or discover `MoMo HTMS` inside the OS Share Sheet.
- **Codebase Touchpoints:** `src/screens/ShopeeScreen.tsx`, `src/components/ShopeeProductVisual.tsx`, `src/components/ShareSheet.tsx`, `src/data/mockData.ts`, `raw/ref-shopee-feed.jpg`, `raw/ref-shopee-pdp.jpg`

---

### `D-007` — 2-Stage Tracking Confirmation & Zero Forced App-Switching
- **Status:** Implemented (Refined)
- **Decision:** After tapping *"Mua cùng Voucher"* on a Shopee PDP, keep the user inside Shopee (returning to the Shopee Shopping Feed with a native Shopee order confirmation toast) instead of forcing them back into MoMo. If cashback was attached for that product, prepend a **Stage 1** card in *Lịch sử hoàn tiền* and drop a non-blocking OS-style MoMo push notification banner on top (tappable optionally to inspect History). **Stage 2** (48h Fast-Forward) also respects the user's current app without forcing an app jump out of Shopee.
- **Rationale:** Respects Shopee's real 48–72h batch sync delay without leaving users in 3-day confirmation silence, while minimizing forced transitions between MoMo and Shopee ("virtually 0 movement between the 2 apps") to prevent jarring context switches (`raw/momo-htms-redesign-mvp-features-fixes-rationale.md`, Fix #6). Note: Brief cites a 30–90 day payout window in production; prototype currently displays 30–60 days.
- **Hypothesis to Test:** An OS push notification banner over Shopee provides enough tracking reassurance without needing to switch back to MoMo immediately.
- **Codebase Touchpoints:** `src/App.tsx`, `src/screens/ShopeeScreen.tsx`, `src/screens/HistoryScreen.tsx`, `src/components/PushNotificationBanner.tsx`, `src/components/MissingOrderSheet.tsx`

---

### `D-008` — Slim OS App-Switcher Bar & Collapsible Demo Drawer
- **Status:** Implemented (Refined)
- **Decision:** Place a `shrink-0` OS bar above the app canvas featuring a `MoMo ⇄ Shopee` segmented app switcher and a collapsible **"Demo"** drawer (`MoMo Home`, `Biên lai`, `HTMS Hub`, `Shopee`, `Lịch sử`, simulated clipboard toggle, **"Fast-Forward 48h (Shopee Sync)"**, and state reset).
- **Rationale:** Lets moderators steer scenarios without overlapping app headers while keeping app-switching between MoMo and Shopee explicit.
- **Hypothesis to Test:** Interviewees clearly understand when they are in MoMo vs. Shopee without moderator explanation.
- **Codebase Touchpoints:** `src/components/DemoControls.tsx`, `src/App.tsx`

---

### `D-009` — Authentic MoMo Main Menu Start & Explicit App-Switch Transition
- **Status:** Implemented (Refined)
- **Decision:** Start the prototype on an authentic emulation of MoMo's main menu (`raw/ref-momo-home.jpg`) with the lime-green search header, wallet balance card, 4×3 service grid, **"MoMo đề xuất"** featuring *Hoàn Tiền Mua Sắm*, and 5-tab MoMo bottom bar. Inside the HTMS mini-app (`hub` and `history`), pin a sticky `← Trang chủ MoMo` + `••• | ✕` mini-app header above the scroll area, include a `MoMo` home tab in `BottomNav.tsx`, allow tapping the active `MoMo` top pill to return to `home`, and trigger a ~550ms `AppSwitchOverlay` whenever transitioning between MoMo and Shopee.
- **Rationale:** Grounding the MVP inside a realistic MoMo shell tests true discoverability of HTMS from MoMo Home, enables effortless back-and-forth navigation between MoMo Home and HTMS, and removes ambiguity when swapping into the external Shopee app.
- **Hypothesis to Test:** Participants can move freely back and forth between MoMo Home and HTMS and immediately recognize the MoMo ⇄ Shopee app boundary.
- **Codebase Touchpoints:** `src/screens/MoMoHomeScreen.tsx`, `src/components/MoMoHomeBottomNav.tsx`, `src/components/AppSwitchOverlay.tsx`, `src/components/BottomNav.tsx`, `src/screens/HubScreen.tsx`, `src/screens/HistoryScreen.tsx`, `src/App.tsx`, `raw/ref-momo-home.jpg`

---

### `D-010` — Baseline Production Parity: MoMo Home Search Bar Direct Link Paste
- **Status:** Implemented (Existing Production Capability)
- **Decision:** Wire MoMo Home's top search bar (`MoMo mới - Trợ thủ Tài chính`) to open an inline search overlay inside `PhoneFrame` where users can paste (or quick-paste) a Shopee product link, see an inline cashback confirmation card (with estimated VND, payout destination, and livestream exclusion note), and tap **"Xác nhận & Mở Shopee →"** to attach cashback and jump straight back to Shopee PDP without opening HTMS Hub.
- **Rationale:** Matches existing production MoMo HTMS behavior so the prototype establishes an accurate baseline before testing new discovery improvements, and clearly separates existing capabilities from newly proposed features per `raw/momo-htms-final-project-brief-fall-2026.md`.
- **Hypothesis to Test:** Without prompting, most Unaware/Aware users do not discover that MoMo's main search bar accepts Shopee links—validating why Home-level discovery cues are needed.
- **Codebase Touchpoints:** `src/screens/MoMoHomeScreen.tsx`, `src/App.tsx`, `src/data/mockData.ts`

---

### `D-011` — Baseline Production Parity: Automatic Cashback Payout to Túi Thần Tài
- **Status:** Implemented (Existing Production Capability)
- **Decision:** Model `hasTuiThanTai` (default `true`, toggleable in Demo Controls) so confirmed HTMS cashback (Stage 3) automatically deposits into **Túi Thần Tài** (updating its live balance on `MoMoHomeScreen` and adapting destination copy across `HubScreen`, `HistoryScreen`, and push notifications), falling back to **Ví MoMo** when Túi Thần Tài is off. Include a Stage 3 payout simulation trigger in `DemoControls` when Stage 2 orders exist.
- **Rationale:** Reflects production MoMo HTMS routing into Túi Thần Tài so the team can test whether small payouts mixing silently into Túi Thần Tài hide monetary value and dampen the "tiền về ví" retention moment.
- **Hypothesis to Test:** Because Túi Thần Tài balance is masked (`********`) and mixed with existing savings, users underestimate or miss their HTMS cashback unless payout visibility and monetary framing are surfaced explicitly.
- **Codebase Touchpoints:** `src/App.tsx`, `src/screens/MoMoHomeScreen.tsx`, `src/screens/HubScreen.tsx`, `src/screens/HistoryScreen.tsx`, `src/components/DemoControls.tsx`

---

### `D-012` — Home-Level Smart Clipboard Pill & Search Bar Link-Paste Hint
- **Status:** Implemented (Refined)
- **Decision:** Update MoMo Home's top search bar copy to `"Tìm dịch vụ hoặc dán link Shopee hoàn tiền"` and surface a non-blocking floating pill (`absolute bottom-2.5`) on `MoMoHomeScreen` whenever a Shopee link is in the clipboard—showing calm per-order predictability (`Hoàn dự kiến ~XX.XXXđ → Túi Thần Tài / Ví MoMo`) with 1-tap confirmation directly to Shopee PDP (bypassing HTMS Hub) or dismissal via `X`.
- **Rationale:** Surfaces MoMo's existing search-bar link-paste capability (`D-010`) right on the home screen for Unaware (`54.6%`) and Aware (`34%`) users at the exact moment of shopping intent (`raw/momo-htms-final-project-brief-fall-2026.md`).
- **Hypothesis to Test:** Users with a copied Shopee link notice and tap the Home pill or search bar without needing to locate HTMS inside `MoMo đề xuất`.
- **Codebase Touchpoints:** `src/screens/MoMoHomeScreen.tsx`, `src/App.tsx`

---

### `D-013` — `Quản lý chi tiêu` / `Trung Tâm Tài Chính` E-Commerce Cashback Insight
- **Status:** Implemented (Refined)
- **Decision:** Wire `Quản lý chi tiêu` and `Trung Tâm Tài Chính của Khôi` (without noisy warning badges on Home) to open `SpendingInsightSheet` inside `PhoneFrame`, showing detected monthly e-commerce spend (`1.450.000đ` across Shopee/TikTok/Lazada via Ví Trả Sau, bank transfer, and Ví MoMo), calm estimated cashback (`Ước tính có thể hoàn ~42.000đ`), and a 1-tap **"Ghim HTMS ra Trang chủ & Mở ngay →"** CTA.
- **Rationale:** Reaches online shoppers who pay via COD, bank transfer, or Ví Trả Sau rather than MoMo Wallet receipts, turning MoMo's trusted financial-management surfaces into quiet, high-intent HTMS discovery.
- **Hypothesis to Test:** Seeing personal estimated VND from past e-commerce orders motivates non-Wallet/Unaware users to pin and try HTMS without feeling spammed by Home promo badges.
- **Codebase Touchpoints:** `src/components/SpendingInsightSheet.tsx`, `src/screens/MoMoHomeScreen.tsx`, `src/data/mockData.ts`

---

### `D-014` — Passive Per-Order Predictability (Removing Inflated & Promo Copy)
- **Status:** Implemented (Refined)
- **Decision:** Replace `"Đến 12%"` hype on `MoMoHomeScreen`, `ReceiptScreen`, and `HubScreen` with calm, factual copy (`Hoàn Tiền Mua Sắm`, `"tự động hoàn về Túi Thần Tài / Ví MoMo"`), update `LINK_MARKETPLACES` rates to realistic blended ranges (`1–4%`, `2–5%`, etc.), and show concrete per-order VND examples (`vd: ~12.000đ/đơn`) directly on both marketplace and direct-brand cards in `HubScreen` (as well as exact VND estimates on pasted links).
- **Rationale:** Directly addresses the interview Problem Statement (*"khó khăn trong việc dự đoán khoản tiết kiệm"*, `raw/problem-statement-and-non-goals.md`) while matching a passive, bank-like cashback mental model (similar to VCB Digi).
- **Contradictions / Friction (2026-12-12):** Initially added 3 marketing trust micro-pills (`💵 Tiền mặt 100%`, `🚫 Không mức rút tối thiểu`, `✨ Cộng dồn voucher sàn`), a `"Tiền thật"` badge on Home, and `"Cộng dồn voucher"` / `"Hoàn tiền thật mỗi ngày"` promo copy. Hands-on walkthrough of the prototype revealed these read like ads screaming at the user and added visual clutter rather than solving per-order savings predictability—so they were stripped out.
- **Hypothesis to Test:** Calm, realistic rate ranges + concrete per-order VND examples help users predict savings accurately before tapping, without promo fatigue.
- **Codebase Touchpoints:** `src/data/mockData.ts`, `src/screens/MoMoHomeScreen.tsx`, `src/screens/ReceiptScreen.tsx`, `src/screens/HubScreen.tsx`

---

### `D-015` — Passive Túi Thần Tài Cashback Visibility & Calm Ledger
- **Status:** Implemented (Refined)
- **Decision:** Surface a quiet `+... HTMS` / `+... chờ` micro-pill on the `Túi Thần Tài` (or `Ví MoMo`) balance slot in `MoMoHomeScreen` (visible even when balances are masked behind `********`), and keep `HistoryScreen` a clean, calm 3-step ledger without top promo cards or cross-sell buttons.
- **Rationale:** Prevents small rebates (~28k/month average) from vanishing silently inside Túi Thần Tài (`D-011`) while respecting a passive, trustworthy banking feel (`raw/problem-statement-and-non-goals.md`).
- **Contradictions / Friction (2026-12-12):** Initially added an `"Ước tính tiền thật 1 năm"` toggle card in `HubScreen` (`ANNUAL_ESTIMATOR_PRESETS`), everyday purchasing-power comparisons (`getEverydayValueLabel`, e.g., *"≈ 1 ly cà phê"*), and an **Everyday Value & 1-Tap Use** cross-sell card (`Nạp ĐT / Data ngay`, `Giữ sinh lời Túi Thần Tài`) at the top of `HistoryScreen`. Hands-on demo review showed these felt like cluttered ads pushing the ledger down rather than passive cashback utility, so all three were removed.
- **Hypothesis to Test:** A quiet `+... HTMS` status pill on Home + transparent Stage 1/2/3 ledger in History provides sufficient payout visibility and trust without promo clutter.
- **Codebase Touchpoints:** `src/screens/MoMoHomeScreen.tsx`, `src/screens/HistoryScreen.tsx`, `src/App.tsx`
