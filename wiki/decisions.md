# Product & UX Decision Log (`wiki/decisions.md`)

Structured decision records for the **MoMo HTMS Redesign MVP**. Kept synchronized with `src/` and updated whenever user interviews in `wiki/interviews/` validate, refine, or contradict assumptions.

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
- **Rationale:** Captures high-intent e-commerce payers right after checkout when wallet trust is highest, without interrupting transaction confirmation, while making the "pin to home" outcome visibly real on MoMo Home.
- **Hypothesis to Test:** Users notice and understand the contextual pin prompt on the receipt without feeling spammed, and notice the pinned tile on MoMo Home.
- **Codebase Touchpoints:** `src/screens/ReceiptScreen.tsx`, `src/screens/MoMoHomeScreen.tsx`, `src/components/MoMoHomeBottomNav.tsx`

---

### `D-003` — Dynamic Clipboard Auto-Paste & Non-Blocking Bottom Banner
- **Status:** Implemented (Refined)
- **Decision:** When a user copies any Shopee product link (via `Chia sẻ → Sao chép liên kết` in Shopee or Demo Controls), automatically paste that specific product's URL into the HTMS Hub link bar with a `Tự động dán` badge + 1-tap `Kích hoạt` button, and slide up a non-blocking bottom banner (*"Phát hiện link Shopee: [Product] — Kích hoạt hoàn tiền ngay →"*).
- **Rationale:** Tests real copy-paste friction with dynamic product data instead of a static placeholder, while preserving store browsing if the clipboard link was unintentional.
- **Hypothesis to Test:** Interviewees notice the auto-pasted link immediately upon opening MoMo HTMS Hub and trust 1-tap activation.
- **Codebase Touchpoints:** `src/screens/HubScreen.tsx`, `src/components/DemoControls.tsx`, `src/App.tsx`, `src/data/mockData.ts`

---

### `D-004` — Static 1-Line Eligibility Warning Badge
- **Status:** Implemented
- **Decision:** Replace fast-scrolling marquee/ticker tips with a static 1-line warning badge placed right above the store grid: *"⚠️ Chỉ áp dụng giỏ hàng thường — Đơn Livestream / Video sẽ không được hoàn tiền."*
- **Rationale:** Fast-scrolling tickers are frequently ignored or unreadable on mobile, leading to invalid livestream/video orders and user distrust when cashback fails.
- **Hypothesis to Test:** Users can accurately recall after browsing that Livestream/Video orders do not earn cashback.
- **Codebase Touchpoints:** `src/screens/HubScreen.tsx`

---

### `D-005` — Separated Store Grid & 0-Popup 1.5s Redirect Splash
- **Status:** Implemented
- **Decision:** Split the store grid into **4 Link-Supported Marketplaces** (Shopee, TikTok Shop, Lazada, Tiki with *"Hỗ trợ Chia sẻ link"* badge) and **Direct Brands** (FPT Shop, Beauty Box, Vascara, Apple). Tapping any direct brand (or non-Shopee marketplace) triggers a 0-popup 1.5s Redirect Splash (*"Đang kích hoạt hoàn tiền... → Đang mở [Brand]"*) leading directly to the simulated brand checkout page.
- **Rationale:** Clarifies the mental model difference between marketplace link-sharing flows and direct brand affiliate redirects while reassuring users that tracking is active during handoff.
- **Hypothesis to Test:** Users understand why marketplaces have a share-link badge and feel confident during the 1.5s splash transition.
- **Codebase Touchpoints:** `src/screens/HubScreen.tsx`, `src/components/RedirectSplash.tsx`, `src/screens/BrandCheckoutScreen.tsx`, `src/data/mockData.ts`

---

### `D-006` — Pure Untouched Shopee Emulation & OS Share Extension Only
- **Status:** Implemented (Refined)
- **Decision:** Emulate a full 2-view Shopee app (`raw/ref-shopee-feed.jpg` clickable/searchable 6-product shopping feed + `raw/ref-shopee-pdp.jpg` product detail page) with **zero MoMo UI, coaching popups, or back-to-MoMo overlays inside Shopee**. MoMo touches only OS-level surfaces: the OS Share Sheet (`MoMo HTMS` Share Extension + `Sao chép liên kết`) and the OS Share Extension confirmation toast when `MoMo HTMS` is selected.
- **Rationale:** Product scope is strictly limited to MoMo's own ecosystem; embedding custom hints or buttons inside Shopee is unrealistic and biases usability testing.
- **Hypothesis to Test:** Without in-Shopee MoMo prompts, users naturally either copy a link and open MoMo (triggering Auto-Paste) or discover `MoMo HTMS` inside the OS Share Sheet.
- **Codebase Touchpoints:** `src/screens/ShopeeScreen.tsx`, `src/components/ShopeeProductVisual.tsx`, `src/components/ShareSheet.tsx`, `src/data/mockData.ts`, `raw/ref-shopee-feed.jpg`, `raw/ref-shopee-pdp.jpg`

---

### `D-007` — 2-Stage Tracking Confirmation & Zero Forced App-Switching
- **Status:** Implemented (Refined)
- **Decision:** After tapping *"Mua cùng Voucher"* on a Shopee PDP, keep the user inside Shopee (returning to the Shopee Shopping Feed with a native Shopee order confirmation toast) instead of forcing them back into MoMo. If cashback was attached for that product, prepend a **Stage 1** card in *Lịch sử hoàn tiền* and drop a non-blocking OS-style MoMo push notification banner on top (tappable optionally to inspect History). **Stage 2** (48h Fast-Forward) also respects the user's current app without forcing an app jump out of Shopee.
- **Rationale:** Minimizing forced transitions between MoMo and Shopee ("virtually 0 movement between the 2 apps") prevents jarring context switches after shopping.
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
