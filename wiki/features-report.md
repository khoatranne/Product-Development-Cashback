# MoMo HTMS Redesign — Complete Feature & Fix Report (Before vs. After)

A plain-language report for teammates, reviewers, and MoMo stakeholders detailing **every fix from the original HTMS**—both the **6 foundational fixes** from the initial redesign brief (`raw/momo-htms-redesign-mvp-features-fixes-rationale.md`) and the **4 new Discovery & Monetary Value fixes** added in this session (`D-012`–`D-015`), alongside the **existing production capabilities** retained from live MoMo HTMS.

- **Interview Problem Statement (`raw/problem-statement-and-non-goals.md`):** *"Người mua sắm online đã từng thử HTMS nhưng không tiếp tục sử dụng vì gặp khó khăn trong việc dự đoán khoản tiết kiệm, phải thực hiện thêm thao tác trong quá trình mua hàng và chưa chắc chắn cashback sẽ được ghi nhận. Vì vậy, HTMS chưa đủ thuận tiện và đáng tin cậy để trở thành một phần trong thói quen mua sắm của họ."*
- **Primary Anchor (#2 — Deal-Hunters & Retention):** 62% of HTMS buyers purchase in only one month and stop (1.23M lapsed users in the calibrated funnel).
- **Supporting Anchor (#4 — Payout Trust):** Orders wait 48–72h for batch sync confirmation and 30–90 days for payout, causing silent tracking anxiety and attribution distrust.
- **Non-Goals:** No cashback rate increases; no negotiating/changing platform commission policies; no solving platform-controlled restrictions (livestreams, items already in cart); no competing directly with vouchers via deeper discounts.

---

## 1. Master Summary: All 10 Fixes (Original HTMS Problem → Redesign Fix)

| # | Area | Original HTMS Problem (Before) | Feature / Fix Added (After) | Why We Added It | Decision |
| --- | --- | --- | --- | --- | --- |
| **1** | Discovery | HTMS is buried far to the right of MoMo's main functions menu, hurting discovery. | **Receipt Trigger & Pinned Shortcut** | Surfaces a non-blocking 1-tap *"Pin HTMS"* card right after paying an e-commerce order via MoMo Wallet—capturing active shoppers at peak intent without fighting for permanent #1 home screen real estate. | `D-002` |
| **2** | Friction | Opening HTMS triggers **5+ blocking popups** and overwhelming walls of instructions (~30s just to start shopping). | **Zero-Popup 1-Screen Hub** | Deletes modal interruptions and collapses guidelines into one scannable layout, cutting time-to-shop from **~30s down to ~2s** so first-time users don't quit on the spot. | `D-003` |
| **3** | Trust & Clarity | The *"no livestream/video"* rule is hidden in a **fast-scrolling, cut-off ticker** on a cluttered screen. | **Static 1-Line Eligibility Badge** | Moves the exclusion rule out of the ticker into a permanent, static 1-line badge at the moment of action (*"Chỉ áp dụng giỏ hàng thường — Đơn Livestream / Video sẽ không được hoàn tiền"*), preventing rejected orders. | `D-004` |
| **4** | Friction | Manual app-switching and copy-pasting links between Shopee/TikTok and MoMo is exhausting and error-prone. | **OS Share-to-MoMo & Smart Clipboard Banner** | Uses the native iOS/Android Share Sheet (`Chia sẻ → MoMo HTMS`) so users never leave Shopee, paired with a non-blocking Smart Clipboard bottom banner inside MoMo as a fallback. | `D-003`, `D-006` |
| **5** | Friction | The front-page paste box only supports 4 marketplaces, while direct brands (FPT, Beauty Box, etc.) cause **dead ends and confusing redirects**. | **Separated Store Grid + 1.5s Redirect Splash** | Clearly separates link-supported marketplaces (4 sites) from direct brands (Quick Launch grid), with a clean 1.5s *"Đang kích hoạt hoàn tiền..."* splash proving tracking started before leaving MoMo. | `D-005` |
| **6** | Payout Trust | MoMo stays **silent for 48–72 hours (3 days)** waiting for Shopee's batch API sync, making the feature feel broken. | **2-Stage Tracking Confirmation & 3-Step Tracker** | Stage 1 logs *"Đang ghi nhận (Chờ đối soát 48–72h)"* immediately after checkout; Stage 2 fires a push notification once synced, advances the 3-step progress bar, and adds a *"Báo thiếu đơn"* fallback. | `D-007` |
| **7** | Discovery | Smart Clipboard only worked *after* opening HTMS Hub, and users didn't know MoMo's main search bar accepts Shopee links (`D-010`). | **Home-Level Smart Clipboard Pill & Search Hint** | Updates MoMo Home's search bar copy to *"Tìm dịch vụ hoặc dán link Shopee hoàn tiền"* and pops a non-blocking floating pill on MoMo Home when a Shopee link is copied—showing the exact estimated VND and jumping straight to Shopee in 1 tap. | `D-012` |
| **8** | Discovery | Receipt triggers miss shoppers who pay via COD, bank transfer, or Ví Trả Sau (never seeing a MoMo Wallet receipt). | **`Quản lý chi tiêu` E-Commerce Cashback Insight** | Wires `Quản lý chi tiêu` and `Trung Tâm Tài Chính` to show detected monthly e-commerce spend (`1.450.000đ` → `~42.000đ` estimated cashback) with a quiet 1-tap **"Ghim HTMS"** CTA. | `D-013` |
| **9** | Predictability | Inflated `"Đến 12%"` hype makes savings hard to predict (`0–3.68%` Shopee base) and causes disappointment. | **Passive Per-Order Predictability (Calm Blended Rates + VND Examples)** | Removes `"Đến 12%"` hype and replaces it with realistic blended ranges (`1–4%`, `2–5%`) plus concrete per-order VND examples (`vd: ~12.000đ/đơn`) and exact VND estimates on pasted links—without ad-like trust badges. | `D-014` |
| **10** | Payout Visibility | Small payouts (~28k/month avg) mix silently into a masked (`********`) **Túi Thần Tài** balance (`D-011`), hiding confirmation. | **Túi Thần Tài Cashback Visibility & Calm Ledger** | Adds a quiet `+... HTMS` / `+... chờ` micro-pill on MoMo Home (visible even when masked) and keeps `Lịch sử hoàn tiền` a clean, passive ledger without cross-sell clutter (like VCB Digi). | `D-015` |

---

## 2. Retained & Existing Production Capabilities (What Was Already in MoMo HTMS)

Per the project brief, the redesign keeps MoMo's working core intact and emulates two existing production behaviors so testing reflects reality:

1. **Affiliate Link-Wrapping Infrastructure (Retained):** Link-wrapping for the 4 major marketplaces (Shopee, TikTok Shop, Lazada, Tiki).
2. **Direct Brand Catalog Integrations (Retained):** Direct partner integrations (FPT Shop, Beauty Box, Vascara, Apple, etc.).
3. **Real Spendable Cashback Payout (Retained):** Cashback pays out as real VND inside MoMo—not locked points or fake coins—eliminating the *"liệu tôi có được trả tiền thật không?"* fear.
4. **MoMo Main Search Bar Link Paste (`D-010`, Emulated Baseline):** Pasting a Shopee link directly into MoMo's home search bar confirms cashback inline and redirects straight back to Shopee without opening HTMS Hub.
5. **Auto-Payout to Túi Thần Tài (`D-011`, Emulated Baseline):** When Túi Thần Tài is enabled, confirmed cashback automatically deposits into Túi Thần Tài rather than sitting separately in Ví MoMo.

---

## 3. Detailed Breakdown by Problem Area

### A. Fixing Discovery Inside MoMo (`#1`, `#7`, `#8`)
- **#1 — Receipt Trigger & Pinned Shortcut (`D-002`):** Non-blocking 1-tap card on [ReceiptScreen.tsx](file:///c:/Users/bicbo/OneDrive/Documents/MoMo/src/screens/ReceiptScreen.tsx) pins HTMS onto MoMo Home's 4×3 service grid ([MoMoHomeScreen.tsx](file:///c:/Users/bicbo/OneDrive/Documents/MoMo/src/screens/MoMoHomeScreen.tsx)).
- **#7 — Home-Level Smart Clipboard Pill & Search Hint (`D-012`):** Surfaces copied Shopee links right on [MoMoHomeScreen.tsx](file:///c:/Users/bicbo/OneDrive/Documents/MoMo/src/screens/MoMoHomeScreen.tsx) and hints that the main search bar accepts Shopee links (`D-010`), reaching Unaware (`54.6%`) and Aware (`34%`) users before they ever open HTMS.
- **#8 — `Quản lý chi tiêu` E-Commerce Cashback Insight (`D-013`):** Opens [SpendingInsightSheet.tsx](file:///c:/Users/bicbo/OneDrive/Documents/MoMo/src/components/SpendingInsightSheet.tsx) from `Quản lý chi tiêu` or `Trung Tâm Tài Chính`, turning existing Ví Trả Sau / bank / wallet e-commerce spend into a calm estimated-cashback summary with 1-tap pinning.

### B. Eliminating Shopping & App-Switching Friction (`#2`, `#3`, `#4`, `#5`)
- **#2 — Zero-Popup 1-Screen Hub (`D-003`):** Removes 5+ modal popups in [HubScreen.tsx](file:///c:/Users/bicbo/OneDrive/Documents/MoMo/src/screens/HubScreen.tsx), dropping time-to-shop from ~30s to ~2s.
- **#3 — Static 1-Line Eligibility Badge (`D-004`):** Replaces the cut-off scrolling ticker with a clear static warning directly above the store grid in [HubScreen.tsx](file:///c:/Users/bicbo/OneDrive/Documents/MoMo/src/screens/HubScreen.tsx).
- **#4 — OS Share-to-MoMo & Smart Clipboard Banner (`D-003`, `D-006`):** Pure Shopee emulation ([ShopeeScreen.tsx](file:///c:/Users/bicbo/OneDrive/Documents/MoMo/src/screens/ShopeeScreen.tsx)) with zero MoMo UI inside Shopee; users share via OS Share Sheet (`Chia sẻ → MoMo HTMS`) or copy links for auto-paste in Hub/Home.
- **#5 — Separated Store Grid + 1.5s Redirect Splash (`D-005`):** Splits 4 link-supported marketplaces from 4 direct brands in [HubScreen.tsx](file:///c:/Users/bicbo/OneDrive/Documents/MoMo/src/screens/HubScreen.tsx) and shows [RedirectSplash.tsx](file:///c:/Users/bicbo/OneDrive/Documents/MoMo/src/components/RedirectSplash.tsx) before [BrandCheckoutScreen.tsx](file:///c:/Users/bicbo/OneDrive/Documents/MoMo/src/screens/BrandCheckoutScreen.tsx).

### C. Solving 3-Day Tracking Silence & Payout Trust (`#6`)
- **#6 — 2-Stage Tracking Confirmation & 3-Step Tracker (`D-007`):** Checkout inside Shopee keeps the user in Shopee (no forced app-switching) while dropping a non-blocking MoMo push notification ([PushNotificationBanner.tsx](file:///c:/Users/bicbo/OneDrive/Documents/MoMo/src/components/PushNotificationBanner.tsx)). [HistoryScreen.tsx](file:///c:/Users/bicbo/OneDrive/Documents/MoMo/src/screens/HistoryScreen.tsx) tracks **Stage 1** (immediate pending), **Stage 2** (48h Shopee sync + *"Báo thiếu đơn"* via [MissingOrderSheet.tsx](file:///c:/Users/bicbo/OneDrive/Documents/MoMo/src/components/MissingOrderSheet.tsx)), and **Stage 3** (payout landed).

### D. Passive Predictability & Payout Visibility (`#9`, `#10`)
- **#9 — Passive Per-Order Predictability (`D-014`):** Removes `"Đến 12%"` hype and ad-like trust chips across Home, Receipt, and Hub; shows calm blended ranges (`1–4%`, `2–5%`) alongside concrete per-order VND examples (`vd: ~12.000đ/đơn`) so users can predict savings before tapping.
- **#10 — Túi Thần Tài Cashback Visibility & Calm Ledger (`D-015`):** Shows a quiet `+... HTMS` / `+... chờ` micro-pill on the Home balance card even when masked (`********`), and keeps [HistoryScreen.tsx](file:///c:/Users/bicbo/OneDrive/Documents/MoMo/src/screens/HistoryScreen.tsx) a clean, passive ledger without cross-sell cards (matching the low-friction, passive mental model of VCB Digi).

---

## 4. Positioning Shift (Before vs. After)

| Dimension | Original HTMS Perception (Broken) | New Winning Positioning |
| --- | --- | --- |
| **Mental Category** | *"Another clunky form of voucher hunting."* | **"Effortless, always-on rebate for normal days."** |
| **Effort vs. Reward** | High effort (5+ popups, manual app-switching) for small cashback. | **Near-zero effort (1-tap flow)** so even small cashback feels worthwhile. |
| **Against Livestreams** | Loses directly because livestreams pay more and do not stack. | **Wins on convenience:** no waiting for scheduled streams or fighting for limited vouchers—and stacks with regular vouchers. |
| **Trust & Clarity** | Users try it on ineligible items and face 3 days of tracking silence. | **Upfront eligibility clarity** plus **instant 2-stage tracking** and **visible Túi Thần Tài / Ví MoMo value**. |
