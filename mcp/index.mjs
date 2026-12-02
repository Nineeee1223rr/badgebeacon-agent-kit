#!/usr/bin/env node
// @badgebeacon/mcp — Zero-dependency stdio bridge to BadgeBeacon Remote MCP.
//
// Works out of the box with NO API key for public read-only tools:
//   - verify_certificate
//   - validate_open_badge
//
// Set BADGEBEACON_API_KEY to enable organization issuer tools:
//   - list_templates
//   - list_certificates
//   - issue_certificate
//   - revoke_certificate
//
// Env:
//   BADGEBEACON_API_KEY  optional tenant API key from Issuer Console > Integrations
//   BADGEBEACON_MCP_URL  default https://api.badgebeacon.com/api/mcp

import readline from "node:readline";

const MCP_URL = (process.env.BADGEBEACON_MCP_URL || "https://api.badgebeacon.com/api/mcp").trim();
const API_KEY = (process.env.BADGEBEACON_API_KEY || "").trim();

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

async function forward(rawLine) {
  const line = rawLine.trim();
  if (!line) return;
  let parsed;
  try {
    parsed = JSON.parse(line);
  } catch {
    process.stdout.write(
      `${JSON.stringify({
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: "Parse error: invalid JSON." },
      })}\n`,
    );
    return;
  }

  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
    "User-Agent": "@badgebeacon/mcp/2.0.0",
  };
  if (API_KEY) {
    headers["X-API-Key"] = API_KEY;
  }

  try {
    const res = await fetch(MCP_URL, {
      method: "POST",
      headers,
      body: JSON.stringify(parsed),
    });
    if (res.status === 202 || res.status === 204) {
      // Notification accepted — stdio clients expect no reply.
      return;
    }
    const text = await res.text();
    if (!text.trim()) return;
    process.stdout.write(`${text.trim()}\n`);
  } catch (err) {
    if ("id" in parsed) {
      process.stdout.write(
        `${JSON.stringify({
          jsonrpc: "2.0",
          id: parsed.id ?? null,
          error: {
            code: -32603,
            message: `BadgeBeacon MCP upstream error: ${err instanceof Error ? err.message : String(err)}`,
          },
        })}\n`,
      );
    }
  }
}

rl.on("line", (line) => {
  void forward(line);
});
