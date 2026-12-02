# Publishing checklist (run from your own logged-in machine)

## 1. GitHub (public repo)
```bash
cd agent-kit
git init -b main && git add -A && git commit -m "BadgeBeacon agent kit"
git remote add origin git@github.com:<YOUR_ORG_OR_USER>/badgebeacon-agent-kit.git
git push -u origin main
```
Then update `repository.url` in `mcp/package.json` to the real URL.

## 2. npm
```bash
cd agent-kit/mcp
npm login                      # needs the @badgebeacon scope/org (create it at npmjs.com/org/create first)
npm publish --access public
```
Smoke test: `echo '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | npx -y @badgebeacon/mcp`

## 3. MCP directories (all require your own account)
| Directory | How |
| :-- | :-- |
| Official MCP Registry | `npx mcp-publisher init && npx mcp-publisher login github && npx mcp-publisher publish` (needs a `server.json`; namespace `io.github.<user>/badgebeacon`) |
| Smithery | smithery.ai → Deploy/Add server → connect the GitHub repo (remote URL `https://api.badgebeacon.com/api/mcp`) |
| Glama | glama.ai/mcp/servers → Add Server → paste the repo URL |
| PulseMCP | pulsemcp.com/submit → repo URL |
| awesome-mcp-servers | open a PR adding one line under the relevant category |

Suggested listing text: "Verify certificates and validate Open Badges 2.0/3.0 with no API key; issue Ed25519-signed credentials with a tenant API key."

## 4. n8n
Submit the three files in `n8n/` via creators.n8n.io (workflow templates). Test-import each into n8n first.

## 5. Zapier / Make / ChatGPT
Import `https://api.badgebeacon.com/api/openapi.json`.
