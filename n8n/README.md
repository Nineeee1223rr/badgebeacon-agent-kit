# n8n workflows — review-ready copies (staged, NOT in any repo yet)

These three files are the repo workflows from `agent-kit/n8n/` with the
n8n Creator Hub review requirement added: **sticky notes**. The original
repo files contain ZERO sticky notes, and the Creator Hub review checks for
exactly one yellow overview sticky (100–300 words, with `### How it works`
and `### Setup` headings) — the most likely first-submission rejection cause.

## What changed vs the repo files (nothing else)

Per file, exactly two nodes were PREPENDED (all original nodes, IDs,
connections, parameters and bodies are byte-identical):

1. **"Workflow Overview"** — `n8n-nodes-base.stickyNote`, typeVersion 1,
   position [-360, 40], 480×560, NO `color` field (= default yellow),
   content 131–150 words with `### How it works` + `### Setup`.
2. **"Section — Flow"** — same type, `color: 7` (white), <50 words,
   stretched over the node row.

Validation performed on these staged copies: JSON parses; connections
identical to the originals; node IDs unique; overview word counts
131/140/150 (within 100–300); section word counts 19/21/28 (under 50).

## Where they go

Replace the three files in BOTH repos (keep them byte-identical):
- Public repo `Nineeee1223rr/badgebeacon-agent-kit`: `n8n/*.json`
- Private repo `thomaswangyubo/BadgeBeacon`: `agent-kit/n8n/*.json`

## Remaining caveats (NOT fixed here — importer must handle)

- Every workflow hardcodes `templateId: 1` in the HTTP Request body.
  The importer must substitute their own BadgeBeacon template ID.
- API key comes from `$env.BADGEBEACON_API_KEY` (works self-hosted; on
  n8n Cloud the fallback literal `REPLACE_WITH_YOUR_API_KEY` would be
  sent as the key and auth would fail — use an n8n credential instead).
- No error-handling / retry / notification nodes in any workflow.
- Retired 2026-12-04 (ChatGPT audit #5, item 5a): the `stripe-to-certificate.json`
  template was deleted — it issued a certificate on `checkout.session.completed`
  without checking `payment_status`, and Stripe is not a supported BadgeBeacon
  payment method. Do not re-add it.
