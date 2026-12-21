# TRPsych Labs — AI Studio Targeted SEO Repair Kit

This is a prepared package for the user to upload to Gemini AI Studio while working on `flexcodingonly/Psychguide`. The user requested three narrow repairs: **English medication SEO**, **historical keyword mismatches**, and **selective old/new meta description comparisons**.

## Files

- `AI_STUDIO_MASTER_PROMPT.txt` — copy/paste into AI Studio.
- `seo_zero_loss_review.mjs` — ready-to-run, read-only Node.js audit. Reads the full actual source datasets and creates reports under `.seo-targeted-review/`.
- `SEO_TARGETS_148.json` — **exact source-audited 148 medication IDs** at the specified commit, with priority clinical topics.
- `PRIORITY_META_ROUTES.json` — 24 curated URL review cases. Not automatic replacement instructions.
- `SEO_REPAIR_SPEC.md` — context, methodology and safety requirements.

## How to use in AI Studio

1. Open the **current full Psychguide project** in AI Studio. Keep all files in this ZIP together and make them available in the workspace (e.g., `tools/seo-targeted-review/`).
2. Paste the complete contents of `AI_STUDIO_MASTER_PROMPT.txt` into the chat.
3. The agent must FIRST run `node tools/seo-targeted-review/seo_zero_loss_review.mjs .`, review reports in `.seo-targeted-review/`, then implement focused source changes.
4. The initial snapshot (`.seo-targeted-review/00_immutable_prechange_snapshot.json`) must be kept across pre- and post-change runs.
5. After changes and tests pass, review the before/after report and *then* sync to GitHub deliberately. Neither the audit tool nor prompt authorizes automatic deployment or a main-branch push.

**This kit does not itself change website code.** It gives the AI Studio workspace a reproducible, source-based, targeted repair plan and executable triage. Clinical editorial review remains necessary for ambiguous medication facts and historical terms.

## Evidence provenance

Repo: https://github.com/flexcodingonly/Psychguide  
Source SHA: `9c33f5bb8c25774ea7bbd568b8e9a79c041e958f`  
Compared to: `96b3afa1f64df56ba2deee02e5efaf291692e711` (pre-Engine-5 metadata baseline); previous last release `74c5e0d30e764aaa177ba3c4349a242980c0ddaa`.
