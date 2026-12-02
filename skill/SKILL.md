---
name: badgebeacon-credentials
description: Integrate BadgeBeacon verifiable digital certificates, Remote MCP tools, Open Badges 2.0/3.0 validation, and embeddable verification widgets into websites, LMS apps, n8n/Zapier workflows, and AI agents.
---

# BadgeBeacon Integration Skill

Use this skill whenever the user wants to:
- Issue Ed25519-signed verifiable digital certificates from an app, LMS, webhook, or AI agent
- Verify a BadgeBeacon certificate ID (`BB-YYYY-XXXXXX`) or validate any third-party Open Badges 2.0/3.0 / VC-JWT badge
- Embed a live `"Verified by BadgeBeacon"` badge widget on a website or graduate portfolio
- Connect Claude, Cursor, Codex, Antigravity, n8n, Zapier, or Make to BadgeBeacon

## 1. Remote MCP (Fastest for AI Agents — Zero Install)

- **Endpoint**: `https://api.badgebeacon.com/api/mcp` (Streamable HTTP JSON-RPC 2.0)
- **Public zero-key tools**:
  - `verify_certificate({ code })` — live status (`valid`, `expired`, `revoked`, `not_found`), issuer, holder, and Ed25519 signature check
  - `validate_open_badge({ badgeUrl | badgeJson | rawText })` — free Open Badges 2.0/3.0 & VC-JWT validator
- **Authenticated organization tools** (pass `X-API-Key: <key>` or `Authorization: Bearer <key>`):
  - `list_templates()` — fetch `templateId` values before issuing
  - `list_certificates({ limit?, offset? })`
  - `issue_certificate({ templateId, holderName, holderEmail?, issuedDate?, autoEmail? })`
  - `revoke_certificate({ id, reason? })`

## 2. REST API (OpenAPI 3.1)

- **Spec**: `https://api.badgebeacon.com/api/openapi.json`
- **Issue up to 200 certificates in one call**:
  ```http
  POST https://api.badgebeacon.com/api/certificates/issue
  X-API-Key: <YOUR_BADGEBEACON_API_KEY>
  Content-Type: application/json

  {
    "templateId": 1,
    "autoEmail": true,
    "recipients": [
      { "holderName": "Alex Rivera", "holderEmail": "alex@example.com" }
    ]
  }
  ```
- **Public live verification (no auth)**:
  `GET https://api.badgebeacon.com/api/verify?code=BB-2026-ABC123`
- **A4 Landscape PDF download (no auth)**:
  `GET https://api.badgebeacon.com/api/certificates/BB-2026-ABC123/pdf`

## 3. Embeddable Verification Widget (~6.5 KB Vanilla JS)

Add live certificate verification badges to any site or graduate portfolio with zero dependencies:

```html
<div data-badgebeacon-code="BB-2026-ABC123" data-theme="light" data-variant="card">
  <a href="https://badgebeacon.com/verify/BB-2026-ABC123" target="_blank" rel="noopener">
    Verified by BadgeBeacon
  </a>
</div>
<script src="https://badgebeacon.com/embed/verify-widget.js" async></script>
```

## 4. Guardrails & Honesty Rules

- Never hardcode or commit a user's `X-API-Key`; read it from the `BADGEBEACON_API_KEY` environment variable.
- BadgeBeacon follows W3C Verifiable Credentials and Open Badges 3.0-shaped JSON conventions; never claim formal endorsement or official accreditation from W3C or 1EdTech.
- Describe certificates accurately as **tamper-evident** and **Ed25519 cryptographically signed** (avoid hyperbolic absolute-security claims).
