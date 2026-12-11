# MoMo HTMS Redesign: MVP Features, Fixes & Strategic Rationale

- **Source Type:** Project Brief / Strategic Rationale PDF (3 pages, ingested from user upload)
- **Project:** Product Development Final Project (Fall 2026) — Fulbright University Vietnam x MoMo
- **Feature:** Hoàn Tiền Mua Sắm (HTMS)
- **Scope:** 3–6 Month Product Proposal & MVP Redesign (No Cashback Rate Increases)

---

## 1. Executive Summary & Anchor Framing

### Problem & Anchor Selection

- **Primary Anchor — #2: Deal-Hunters & Retention:** 62% of HTMS buyers purchase in only one month and stop (1.23M lapsed users).
- **Supporting Anchor — #4: Payout Trust:** Orders wait for confirmation and can fail due to tracking/attribution errors, compounded by a 3-day confirmation silence and a 30–90 day payout window.
- **Core Thesis:** Preliminary user interviews and our customer journey audit show that 1.23M users do not churn merely because they are deal-hunters—they churn because a buried entry point, 5+ blocking popups, exhausting manual app-switching, and silent tracking make the first experience feel broken. Even frugal power users compare HTMS unfavorably to livestream sales because the effort-to-reward ratio feels too high.

### Solution Guardrails

- **No Cashback Rate Increases:** All fixes focus on dropping user effort to near-zero and establishing real-time trust rather than out-paying livestream deals.
- **Affiliate Tracking Preserved:** Unlike bank card-linked cashback (e.g., VCB Digi), Shopee and TikTok Shop require an affiliate tracking link prior to checkout.
- **MoMo-Side Feasibility:** Every proposed feature operates within MoMo's frontend, OS integration, and notification layer without requiring e-commerce platforms to alter their 48–72 hour batch sync APIs.

---

## 2. Complete List of MVP Features & Fixes

| # | Feature / Fix Added | Problem It Solves | Strategic Rationale & Why We Added It |
| --- | --- | --- | --- |
| 1 | Receipt Trigger & Pinned Shortcut | HTMS is buried far to the right of MoMo's main functions menu, hurting discovery. | Surfaces a non-blocking 1-tap "Pin HTMS" prompt right after a user pays an e-commerce order via MoMo Wallet. This targets active online shoppers at the exact moment of intent without fighting for permanent #1 home screen real estate. |
| 2 | Zero-Popup 1-Screen Hub | Opening HTMS triggers 5+ blocking popups and overwhelming walls of instructions. | Deletes modal interruptions and collapses guidelines into a single scannable layout, cutting time-to-shop from ~30 seconds of closing popups down to ~2 seconds so first-time users do not quit on the spot. |
| 3 | Static Eligibility Badge | The "no livestream/video" rule is hidden in a fast-scrolling, cut-off ticker on a cluttered screen. | Moves the critical exclusion rule out of the ticker and places it as a permanent, static 1-line badge at the moment of action ("Regular cart only — no livestreams"). This prevents rejected orders and repositions HTMS as an effortless everyday rebate rather than a competitor to livestream sales. |
| 4 | Share-to-MoMo & Smart Clipboard Banner | Manual app-switching and copy-pasting links between Shopee/TikTok and MoMo is exhausting and error-prone. | Uses the native iOS/Android Share Sheet (Share → MoMo HTMS) so users never leave Shopee, paired with a non-blocking Smart Clipboard bottom banner inside MoMo as a fallback. Keeps affiliate link wrapping intact while eliminating manual copy-pasting. |
| 5 | Separated Store Grid + 1.5s Redirect Splash | The front-page paste box only supports 4 sites (Shopee, TikTok, Lazada, Tiki), while direct brands (FPT, Beauty Box, etc.) cause dead ends and confusing redirects. | Clearly separates link-supported marketplaces (using Share Sheet / Clipboard) from direct brands (using a 0-popup Quick Launch grid). Tapping a direct brand triggers a clean 1.5-second "Activating Cashback → Opening [Brand]" splash to prove tracking started before leaving MoMo. |
| 6 | 2-Stage Tracking Confirmation & 3-Step Tracker | MoMo stays silent for 48–72 hours (3 days) waiting for Shopee's batch API sync, making the feature feel broken. | Respects Shopee's real backend delay by separating what MoMo knows immediately from what Shopee sends later. Stage 1 logs a "Pending Shopee Sync (48–72h)" card in History immediately after checkout. Stage 2 triggers a push notification with the exact Dong amount once Shopee syncs, alongside a 3-step progress bar (Activated → Shopee Confirmed → In Wallet) and a "Report Missing Order" fallback button. |

---

## 3. MVP Scope: Existing HTMS vs. New Additions

- **Retained from Existing HTMS:**
  - Affiliate link-wrapping infrastructure for the 4 major marketplaces (Shopee, TikTok Shop, Lazada, Tiki).
  - Direct brand catalog integrations (FPT Shop, Beauty Box, Vascara, Apple, etc.).
  - Direct cashback payout into MoMo Wallet as real, spendable funds.
- **New Additions (Features #1–#6):**
  - Contextual receipt-based entry and home shortcut pinning.
  - Popup-free 1-screen hub with static eligibility warning.
  - OS Share Sheet (Share-to-MoMo) and non-blocking Smart Clipboard detection.
  - Separated marketplace vs. direct-brand launchpad with a 1.5s tracking splash.
  - 2-stage tracking confirmation notifications and 3-step history progress tracker.

---

## 4. Positioning Shift (Before vs. After)

| Dimension | Current User Perception (Broken) | New Winning Positioning |
| --- | --- | --- |
| **Mental Category** | "Another clunky form of voucher hunting." | "Effortless, always-on rebate for normal days." |
| **Effort vs. Reward** | High effort (5+ popups, app-switching) for small cashback. | Near-zero effort (1-tap flow) so even small cashback feels worthwhile. |
| **Against Livestreams** | Loses directly because livestreams pay more and do not stack. | Wins on convenience: no waiting for scheduled streams or fighting for limited vouchers. |
| **Trust & Clarity** | Users try it on ineligible items and face 3 days of tracking silence. | Upfront eligibility clarity plus instant 2-stage tracking visibility. |
