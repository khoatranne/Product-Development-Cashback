# `raw/` — Immutable Source Documents

This directory holds raw, immutable primary sources for the **MoMo Hoàn Tiền Mua Sắm (HTMS)** product development project:

- User interview transcripts, audio summaries, and field notes (iOS / Android usability sessions)
- Project brief excerpts, stakeholder feedback, and MoMo HTMS policy/UX notes
- Screenshots, screen recordings metadata, and competitor references

## Rules

1. **Immutable:** Never edit, overwrite, rename, or delete user-provided files in `raw/`.
2. **Read-Only for LLMs:** The assistant reads from `raw/` and synthesizes findings into `wiki/` (primarily `wiki/interviews/`, `wiki/decisions.md`, and `wiki/overview.md`).
3. **Traceability:** Every synthesized insight or decision change in `wiki/` should cite the exact source filename in `raw/`.
