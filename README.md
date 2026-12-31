# XGN Creative Intelligence

**XGN MCP Server — version 0.9.0**

An independent, domain-aware creative intelligence engine exposed through the Model Context Protocol (MCP) using Cloudflare Workers and Streamable HTTP.

## Production

- Worker: `xgn-creative-intelligence`
- Production endpoint: https://xgn-creative-intelligence.obiabdi26.workers.dev/mcp
- Health endpoint: https://xgn-creative-intelligence.obiabdi26.workers.dev/
- Protocol: MCP Streamable HTTP
- Current application release: 0.9.0

## Capabilities

XGN provides structured creative and planning assistance across:
- Business concepts and validation
- Technology and product concepts
- Game design
- Content and marketing
- Education and learning design
- Story and narrative development

The engine supports automatic domain detection, explicit domain selection, Indonesian and English output, genre-aware story development, and deterministic variation.

## MCP tools

| Tool | Purpose |
| --- | --- |
| `xgn_status` | Reports service status and application version. |
| `list_xgn_capabilities` | Describes supported domains and capabilities. |
| `xgn_creative_principles` | Returns the engine's creative principles. |
| `xgn_story_development_framework` | Returns the story-development workflow. |
| `xgn_project_architecture` | Describes XGN's project architecture. |
| `xgn_generate_ideas` | Generates structured concepts for supported domains. |
| `xgn_orchestrate_project` | Runs a structured four-role project workflow and returns concepts, roadmap, and quality review. |

### Generate ideas

The `xgn_generate_ideas` tool accepts these optional inputs:

| Input | Limit | Description |
| --- | ---: | --- |
| `request` | 4,000 chars | User objective or creative brief. |
| `genre` | 120 chars | Genre or genre combination. |
| `theme` | 500 chars | Theme or direction. |
| `medium` | 120 chars | Target medium or format. |
| `domain` | 40 chars | business, technology, game, content, education, or story. Omit for automatic detection. |
| `count` | 1–10 | Number of generated concepts; defaults to 5. |

Example MCP tool arguments:

```json
{
  "request": "Buat ide aplikasi Android untuk membantu usaha kecil",
  "domain": "technology",
  "medium": "Android",
  "count": 3
}
```

## Multi-role project orchestration (0.9.0)\n\nThe `xgn_orchestrate_project` tool coordinates four deterministic internal roles: Research Analyst, Creative Director, Project Architect, and Quality Reviewer. It returns concept options, a five-phase roadmap, a quality review, risks, and missing information. This is an internal role-based workflow, not four independently hosted AI agents. The current Worker is stateless and does not persist project memory between calls.\n\n## Reliability and request safeguards (0.9.0)

- Only `POST`, `GET`, and `DELETE` are accepted on `/mcp`.
- POST requests must use `application/json`.
- Request bodies are limited to 64 KiB.
- Tool text inputs have explicit maximum lengths.
- Unsupported HTTP methods return `405` with an `Allow` header.
- Unknown routes return `404`.
- Responses include `Cache-Control: no-store`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy: no-referrer`.
- The service does not store MCP sessions; clients use the stateless transport configuration.

These controls reduce accidental oversized or malformed requests. They do not replace platform-level rate limiting, abuse monitoring, or an authenticated access layer for private deployments.

## Development

Requirements: Node.js 24 and npm.

```bash
npm ci
npm test
node --check src/index.js
```

Deployments are performed through GitHub Actions, not from Android Termux. The production workflow validates source and tests before deployment, then runs a live MCP smoke test against the Worker.

## Architecture

- **XGN Core** — universal creative foundation.
- **XGNS** — Stickman Story Director specialization.
- **XGNR** — Roblox Story Director specialization.
- **xGS** — Stickman Production Engine.
- **xGR** — Roblox Production Engine.

Specializations extend the core and do not restrict the supported domains or media.

## Release history

- **0.9.0** — structured multi-role project orchestration, execution roadmap, quality review, and expanded live MCP coverage.\n- **0.8.0** — request size and field-length limits, content-type enforcement, security response headers, expanded negative-path tests, and updated documentation.
- **0.7.0** — domain-aware generation and Indonesian localization.
- **0.6.0** — blended-genre profiles and diversity-aware generation.
- **0.5.0** — initial production MCP deployment.

## Deployment identity archive

The previously verified 0.7.0 deployment is retained as a historical baseline:
- Cloudflare Version ID: `05a378df-7b26-4d64-809d-42e170bd2b80`
- Source commit: `e084ee77b7031a10a46ea2d1731d82ce81607728`

A Cloudflare Version ID identifies a deployed Worker version; a Git commit SHA identifies source history. They are different identifiers.
