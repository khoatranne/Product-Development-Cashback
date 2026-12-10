# Wiki Log

Append-only chronological log of all LLM Wiki operations (`ingest`, `query`, `lint`).

## [2026-12-09] ingest | Initialize MoMo HTMS LLM Wiki & Seed Product Spec
- Created three-layer structure: `raw/README.md`, `AGENTS.md`, and `wiki/` (`index.md`, `log.md`, `overview.md`, `decisions.md`, `interviews/README.md`).
- Seeded `wiki/overview.md` with the MoMo HTMS Redesign MVP product specification (Flows 1–4, visual system, mobile/desktop frame rules, Demo Controls).
- Seeded `wiki/decisions.md` with initial decision records `D-001` through `D-008`.

## [2026-12-09] ingest | Implement MoMo HTMS Redesign MVP Prototype
- Scaffolded Vite + React + TypeScript + Tailwind CSS app (`package.json`, `vite.config.ts`, `tailwind.config.js`, `index.html`).
- Implemented mobile edge-to-edge + desktop `390×844` frame (`src/components/PhoneFrame.tsx`) with `absolute`-contained overlays and sheets.
- Implemented Flow 1 Contextual Entry (`src/screens/ReceiptScreen.tsx`), Flow 2 HTMS Hub (`src/screens/HubScreen.tsx`, `src/components/RedirectSplash.tsx`), Flow 3 Zero-Copy Share-to-MoMo (`src/screens/ShopeeScreen.tsx`, `src/components/ShareSheet.tsx`), Flow 4 2-Stage Tracking & History (`src/screens/HistoryScreen.tsx`, `src/components/PushNotificationBanner.tsx`, `src/components/MissingOrderSheet.tsx`), Direct Brand checkout (`src/screens/BrandCheckoutScreen.tsx`), and Demo Controls (`src/components/DemoControls.tsx`).
- Verified TypeScript (`npx tsc --noEmit`) and production build (`npm run build`).

## [2026-12-09] ingest | Emulate MoMo Main Menu & Clear MoMo-Shopee App Switching
- Archived uploaded reference screenshots to `raw/ref-momo-home.jpg` and `raw/ref-shopee-pdp.jpg`.
- Added authentic MoMo Main Menu start screen (`src/screens/MoMoHomeScreen.tsx`, `src/components/MoMoHomeBottomNav.tsx`) with balance masking, service grid, dynamic pinned HTMS tile, and *MoMo đề xuất → Hoàn Tiền Mua Sắm* entry.
- Refactored `src/components/DemoControls.tsx` into a `shrink-0` OS `MoMo ⇄ Shopee` switcher + collapsible Demo drawer, and added `src/components/AppSwitchOverlay.tsx` for explicit app-swap feedback.
- Upgraded `src/screens/ShopeeScreen.tsx` to emulate `raw/ref-shopee-pdp.jpg` (Trimui Brick Pro PDP, `KCL's HOUSE`, voucher stack, `◀ MoMo` pill) and refactored `src/components/BottomNav.tsx` into a 2-tab HTMS mini-app bar with mini-app capsule headers in `HubScreen.tsx` and `HistoryScreen.tsx`.
- Updated `wiki/overview.md` and `wiki/decisions.md` (`D-002`, `D-006`, `D-008`, added `D-009`).

## [2026-12-09] ingest | Improve MoMo Home-HTMS Navigation & Mobile WebView Hardening
- Extracted sticky `← Trang chủ MoMo` + `••• | ✕` mini-app top bars (`shrink-0`) in `src/screens/HubScreen.tsx` and `src/screens/HistoryScreen.tsx`, and added a `MoMo` Home tab to `src/components/BottomNav.tsx` plus direct home return on tapping the active `MoMo` OS pill in `src/App.tsx`.
- Hardened mobile WebView height fallback (`100vh` + `100dvh` in `src/index.css` & `src/components/PhoneFrame.tsx`) and set `base: './'` in `vite.config.ts` for portable static hosting.
- Updated `wiki/decisions.md` (`D-001`, `D-009`).

## [2026-12-09] ingest | Pure Shopee Shopping Feed, Dynamic Auto-Paste & Zero Forced App Switching
- Archived `raw/ref-shopee-feed.jpg`.
- Expanded `src/types.ts` and `src/data/mockData.ts` with 6 clickable, copyable, buyable `SHOPEE_PRODUCTS` plus `src/components/ShopeeProductVisual.tsx`.
- Rebuilt `src/screens/ShopeeScreen.tsx` into a 100% pure Shopee Shopping Feed + PDP with zero in-Shopee MoMo coaching popups or overlays; purchasing now keeps the user inside Shopee and returns to the Shopping Feed.
- Wired dynamic product clipboard state in `src/App.tsx` and auto-paste UI (`Tự động dán` + `Kích hoạt` + dynamic Smart Clipboard Banner) in `src/screens/HubScreen.tsx`.
- Updated `wiki/overview.md` and `wiki/decisions.md` (`D-003`, `D-006`, `D-007`).
