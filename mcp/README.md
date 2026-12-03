<p align="left">
  <a href="https://badgebeacon.com">
    <img src="https://badgebeacon.com/logos/badgebeacon-wordmark.png" alt="BadgeBeacon" height="38" />
  </a>
</p>

# @badgebeacon/mcp

Official MCP server for [BadgeBeacon](https://badgebeacon.com) — verify certificates, validate third-party Open Badges 2.0/3.0 & VC-JWT credentials, and issue Ed25519-signed digital certificates from Claude, Cursor, Codex, Antigravity, and AI agents.

## Public Zero-Key Usage (Verify & Validate)

No API key required to verify BadgeBeacon certificates or validate any Open Badges 2.0/3.0 credential:

```json
{
  "mcpServers": {
    "badgebeacon": {
      "command": "npx",
      "args": ["-y", "@badgebeacon/mcp"]
    }
  }
}
```

## Organization Issuing Usage (With API Key)

Create an API key in **Issuer Console > Integrations & Webhooks**:

```json
{
  "mcpServers": {
    "badgebeacon": {
      "command": "npx",
      "args": ["-y", "@badgebeacon/mcp"],
      "env": {
        "BADGEBEACON_API_KEY": "your_api_key_here"
      }
    }
  }
}
```

## Tools

- `verify_certificate` *(public, no key)* — Live status & Ed25519 signature check
- `validate_open_badge` *(public, no key)* — Free Open Badges 2.0/3.0 & VC-JWT validator
- `list_templates` *(API key, `read`)* — List certificate templates
- `list_certificates` *(API key, `read`)* — List issued certificates
- `issue_certificate` *(API key, `issue`)* — Issue signed certificate + optional branded email
- `revoke_certificate` *(API key, `revoke`)* — Permanently revoke a certificate
