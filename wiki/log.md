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

## [2026-12-11] ingest | Ingest MoMo HTMS Redesign Strategic Rationale & Old-vs-New Fixes PDF
- Archived the 3-page project brief (`MoMo HTMS Redesign: MVP Features, Fixes & Strategic Rationale`) to `raw/momo-htms-redesign-mvp-features-fixes-rationale.md`.
- Updated `wiki/overview.md` with Problem & Anchor Framing (Anchor #2: 62% 1-month churn / 1.23M lapsed users; Anchor #4: Payout Trust & 30–90 day window), Solution Guardrails (no rate increases, affiliate link preserved, MoMo-side feasibility), and the Old vs. New Positioning Shift.
- Updated `wiki/decisions.md` (`D-002`–`D-007`) with traceability citations to Fixes #1–#6 in `raw/momo-htms-redesign-mvp-features-fixes-rationale.md`, and noted the 30–90 day production payout window vs. 30–60 day prototype copy.

## [2026-12-11] ingest | Ingest Official MoMo HTMS Final Project Brief (Fall 2026)
- Archived the 15-page official brief (`Hoàn Tiền Mua Sắm — Đề bài cho Final Project của sinh viên Fulbright`, David Dương · 25/10/2026) to `raw/momo-htms-final-project-brief-fall-2026.md`.
- Updated `wiki/overview.md` with calibrated funnel metrics (15M MAU baseline: 8.196M Unaware, 5.1M Aware, 1.23M Lapsed, 474k Active MOU), unit economics (`~3.9:1` cashback-to-revenue, `~28k VND/MOU`), market squeeze (`97%` GMV on Shopee + TikTok Shop, `0–3.68%` base Shopee rate), ecosystem retention evidence (`+0.32 USD` per `$1` cashback), regulatory/evidence guardrails, and the closing thesis (*"Sản phẩm cashback tốt nhất là sản phẩm sống sót qua ngày nguồn hoa hồng bị cắt."*).

## [2026-12-11] ingest | Document Existing Production HTMS Search-Paste & Túi Thần Tài Behaviors
- Added two existing production HTMS behaviors (not yet emulated in `src/`) to `wiki/overview.md`:
  1. Pasting an e-commerce product link directly into MoMo's main search bar confirms and redirects straight back to Shopee without opening HTMS Hub.
  2. Confirmed cashback automatically routes into **Túi Thần Tài** when the user has it enabled.

## [2026-12-11] ingest | Emulate Missing Production HTMS Features (Search Bar Link Paste & Túi Thần Tài Auto-Payout)
- Added MoMo Home search overlay in `src/screens/MoMoHomeScreen.tsx` + `handleConfirmSearchLink` in `src/App.tsx` so pasting a Shopee product link directly into MoMo's search bar confirms cashback inline and redirects straight back to Shopee PDP without opening HTMS Hub (`D-010`).
- Added `hasTuiThanTai` state, live `momoBalance` / `tuiThanTaiBalance` tracking, and `handleFastForwardPayout` (Stage 2 → Stage 3) in `src/App.tsx`, with dynamic payout destination copy in `src/screens/MoMoHomeScreen.tsx`, `src/screens/HubScreen.tsx`, `src/screens/HistoryScreen.tsx`, and Demo drawer controls in `src/components/DemoControls.tsx` (`D-011`).
- Updated `wiki/overview.md` and `wiki/decisions.md` (`D-010`, `D-011`) to keep code and wiki in sync.

## [2026-12-11] ingest | Implement Discovery & Monetary Value Fixes (D-012 to D-015)
- Added Home-level Smart Clipboard floating pill and updated MoMo Home search bar hint copy in `src/screens/MoMoHomeScreen.tsx` (`D-012`).
- Created `src/components/SpendingInsightSheet.tsx` and wired `Quản lý chi tiêu` + `Trung Tâm Tài Chính của Khôi` (`~42k bỏ lỡ` badge) in `src/screens/MoMoHomeScreen.tsx` with `MISSED_ECOMMERCE_SPEND` in `src/data/mockData.ts` (`D-013`).
- Replaced `"Đến 12%"` hype across `src/screens/MoMoHomeScreen.tsx`, `src/screens/ReceiptScreen.tsx`, and `src/data/mockData.ts` with honest blended rates, VND-first `"Cộng dồn voucher"` framing, and 3 static trust chips in `src/screens/HubScreen.tsx` (`D-014`).
- Added visible `+... HTMS` / `+... chờ` balance micro-pills in `src/screens/MoMoHomeScreen.tsx`, `getEverydayValueLabel` + `ANNUAL_ESTIMATOR_PRESETS` 1-year estimator in `src/screens/HubScreen.tsx`, and Stage 3 1-tap spend/save actions (`handleUseCashbackAction`) in `src/screens/HistoryScreen.tsx` & `src/App.tsx` (`D-015`).
- Updated `wiki/overview.md` and `wiki/decisions.md` (`D-012`–`D-015`).

## [2026-12-11] ingest | Add Plain-Language Feature & Fix Report (`wiki/features-report.md`)
- Created `wiki/features-report.md` summarizing every existing production capability (`D-010`–`D-011`) and new redesign fix (`D-002`–`D-007`, `D-012`–`D-015`) in plain language, grouped by Discovery, Zero-Friction Shopping, Tracking Trust, and Clear Monetary Value.
- Updated `wiki/index.md` to catalog `features-report.md` and reflect `D-001`–`D-015`.

## [2026-12-11] ingest | Expand `wiki/features-report.md` with Full Before-vs-After Coverage (#1–#10)
- Updated `wiki/features-report.md` to explicitly cover all 6 original redesign fixes from `raw/momo-htms-redesign-mvp-features-fixes-rationale.md` alongside the 4 new Discovery & Monetary Value fixes (`D-012`–`D-015`), the 5 retained/existing production capabilities (`D-010`–`D-011`), and the Before-vs-After Positioning Shift table.

## [2026-12-12] ingest | Archive Interview Problem Statement & Declutter Value UX to Passive Predictability
- Archived the interview-backed Problem Statement & Non-goals to `raw/problem-statement-and-non-goals.md`.
- Decluttered promotional/ad-like value widgets across `src/screens/HubScreen.tsx`, `src/screens/HistoryScreen.tsx`, `src/screens/MoMoHomeScreen.tsx`, `src/screens/ReceiptScreen.tsx`, `src/components/SpendingInsightSheet.tsx`, `src/data/mockData.ts`, and `src/App.tsx`: removed the 3 Hub trust chips, 1-year estimator widget, History Everyday-Value/1-tap cross-sell card, Home `"Tiền thật"`/`~42k bỏ lỡ` badges, and salesy copy, keeping calm per-order VND predictability and quiet `+... HTMS` balance visibility.
- Updated `wiki/overview.md`, `wiki/decisions.md` (`D-012`–`D-015`, with explicit `Contradictions / Friction` notes on `D-014` and `D-015`), and `wiki/features-report.md`.
