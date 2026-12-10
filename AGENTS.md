# AGENTS.md — LLM Wiki Schema & Engineering Conventions

This repository uses Andrej Karpathy's **LLM Wiki** pattern alongside a clickable mobile-first React web prototype (`src/`) for the **MoMo Hoàn Tiền Mua Sắm (HTMS)** university product development project.

---

## 1. Three-Layer Repository Architecture

1. **`raw/` — Immutable Source Layer**
   - Contains primary artifacts dropped by the team: interview notes, transcripts, brief excerpts, screenshots.
   - **Rule:** Never modify, rename, or delete existing files in `raw/`.

2. **`wiki/` — LLM-Owned Knowledge Base**
   - `wiki/index.md`: Master catalog of every page in `wiki/` with one-line summaries and relative links.
   - `wiki/log.md`: Append-only chronological log of all ingest, query, and lint operations.
   - `wiki/overview.md`: Living product brief, problem framing, visual identity, and core user flows.
   - `wiki/decisions.md`: Product & UX Decision Records (`D-001`, `D-002`, ...) with rationale, status, interview hypotheses, and codebase touchpoints.
   - `wiki/interviews/`: Synthesized per-participant or per-batch user interview findings (`wiki/interviews/README.md` defines the template).

3. **`src/` — Clickable Web Prototype (MVP)**
   - React + TypeScript + Tailwind CSS mobile-first app rendered full-screen edge-to-edge on mobile browsers (iOS Safari / Android Chrome) and inside a `390px × 844px` frame on desktop.

---

## 2. Wiki Operations

### A. Ingest (`ingest`)
Triggered whenever new files are added to `raw/` or a new product spec is provided:
1. Read the new source file(s) in `raw/` without modifying them.
2. For user interviews, create or update `wiki/interviews/<participant-or-batch>.md` using the template in `wiki/interviews/README.md`.
3. Update `wiki/overview.md` if project scope, personas, or core flows change.
4. Update `wiki/decisions.md`:
   - Confirm, refine, or challenge existing `D-xxx` entries based on new evidence.
   - Explicitly flag **contradictions** (e.g., if user feedback disproves an assumption or conflicts with an earlier interview) under a `Contradictions / Friction` note rather than silently erasing prior context.
   - Add new `D-xxx` records for newly agreed product/UX changes.
5. Update `wiki/index.md` with any newly created or renamed wiki pages and refreshed one-line summaries.
6. Append a chronological entry to `wiki/log.md` using the exact heading format:
   `## [YYYY-MM-DD] ingest | <Title>`

### B. Query (`query`)
Triggered when answering questions or synthesizing patterns across interviews and decisions:
1. Read `wiki/index.md` first to locate relevant pages instead of scanning everything blindly.
2. Read the cited `wiki/` pages (and `raw/` only if verbatim quote verification is needed).
3. Cite specific `wiki/` filenames and decision IDs (`D-xxx`) in the answer.
4. If the query produces a durable synthesis (e.g., cross-interview friction report), save it to `wiki/` and append:
   `## [YYYY-MM-DD] query | <Title>` to `wiki/log.md`.

### C. Lint (`lint`)
Triggered periodically or before major interview rounds:
1. Verify every markdown file in `wiki/` is listed in `wiki/index.md` and every link resolves.
2. Check for contradictions between `wiki/interviews/` findings and `wiki/decisions.md`.
3. Check for **code-wiki drift**: verify that every `Codebase Touchpoints` path and implemented behavior in `wiki/decisions.md` matches the actual files in `src/`.
4. Append findings and fixes to `wiki/log.md`:
   `## [YYYY-MM-DD] lint | <Title>`

---

## 3. Code-to-Wiki Sync Rules

- Whenever a UX flow, copy string, state transition, or component structure changes in `src/`:
  1. Update the corresponding `D-xxx` entry in `wiki/decisions.md` (`Status`, `Decision`, and `Codebase Touchpoints`).
  2. Update `wiki/overview.md` if a core flow or screen changed.
  3. Append an `ingest` (or `lint`) entry to `wiki/log.md` summarizing the code and wiki sync.
- Never leave `wiki/decisions.md` citing deleted or renamed `src/` paths.
