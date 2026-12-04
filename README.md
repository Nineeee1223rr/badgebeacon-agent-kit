<p align="left">
  <a href="https://badgebeacon.com">
    <img src="https://badgebeacon.com/logos/badgebeacon-wordmark.png" alt="BadgeBeacon" height="38" />
  </a>
</p>

[![Add to Kiro](https://kiro.dev/images/add-to-kiro.svg)](https://kiro.dev/launch/mcp/add?name=badgebeacon&config=%7B%22url%22%3A%22https%3A%2F%2Fapi.badgebeacon.com%2Fapi%2Fmcp%22%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D)

# BadgeBeacon Agent Kit (MCP · Skills · n8n · OpenAPI)

Open-source distribution kit for connecting **Claude, Cursor, Windsurf, Codex, Antigravity, OpenAI Agents, n8n, Zapier, and Make** to [BadgeBeacon](https://badgebeacon.com).

## What's Inside

| Path | Purpose |
| :--- | :--- |
| `mcp/` | Publish-ready `@badgebeacon/mcp` zero-dependency stdio bridge to `https://api.badgebeacon.com/api/mcp` |
| `skill/SKILL.md` | Universal Agent Skill compatible with Claude Code, Codex, Cursor, and Antigravity |
| `n8n/` | 3 ready-to-import n8n workflows (Form/LMS, Stripe Checkout, AI Grader >= 80) |

## Quick Connect (Remote Streamable HTTP MCP — Zero Install)

- **Endpoint**: `https://api.badgebeacon.com/api/mcp`
- **Public zero-key tools**: `verify_certificate`, `validate_open_badge`
- **Organization issuer tools** (`X-API-Key` or `Authorization: Bearer`): `list_templates`, `list_certificates`, `issue_certificate`, `revoke_certificate`

```json
{
  "mcpServers": {
    "badgebeacon": {
      "url": "https://api.badgebeacon.com/api/mcp",
      "headers": {
        "X-API-Key": "<YOUR_BADGEBEACON_API_KEY>"
      }
    }
  }
}
```

## Publishing Checklist (Free Distribution & High-Authority Backlinks)

1. Push this `agent-kit/` folder to a public GitHub repo (e.g. `badgebeacon-agent-kit`).
2. Publish the npm package from `agent-kit/mcp/`:
   ```bash
   cd agent-kit/mcp && npm publish --access public
   ```
3. Submit `@badgebeacon/mcp` + `https://api.badgebeacon.com/api/mcp` to:
   - Official MCP Registry (`registry.modelcontextprotocol.io`)
   - Smithery (`smithery.ai`)
   - Glama (`glama.ai/mcp/servers`)
   - PulseMCP (`pulsemcp.com`)
   - `awesome-mcp-servers` on GitHub
4. Submit the 3 JSON workflows in `agent-kit/n8n/` to the n8n Community Workflow Templates directory.
5. Import `https://api.badgebeacon.com/api/openapi.json` into Zapier Platform, Make.com, and ChatGPT Custom GPT Actions.

## Support & Legal

- **Privacy Policy**: https://badgebeacon.com/legal/privacy/
- **Terms**: https://badgebeacon.com/legal/terms/
- **Support**: info@badgebeacon.com
