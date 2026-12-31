# XGN Creative Intelligence

**XGN MCP Server — version 0.10.0 (development branch)**

An independent, domain-aware creative intelligence engine exposed through the Model Context Protocol (MCP) using Cloudflare Workers and Streamable HTTP.

## Production endpoint

- Worker: xgn-creative-intelligence
- Production endpoint: https://xgn-creative-intelligence.obiabdi26.workers.dev/mcp
- Health endpoint: https://xgn-creative-intelligence.obiabdi26.workers.dev/
- Protocol: MCP Streamable HTTP
- Important: this repository branch is a proposed 0.10.0 update. The production endpoint remains on its currently deployed release until the branch is reviewed and deployed.

## Architecture

- **XGN Core** — universal creative foundation.
- **XGNS** — Stickman Story Director specialization.
- **XGNR** — Roblox Story Director specialization.
- **xGS** — Stickman Production Engine.
- **xGR** — Roblox Production Engine.

Specializations extend the core and do not restrict the supported domains or media.

## MCP tools

| Tool | Purpose |
| --- | --- |
| xgn_status | Reports service status and application version. |
| list_xgn_capabilities | Describes supported domains and capabilities. |
| xgn_creative_principles | Returns XGN creative principles. |
| xgn_story_development_framework | Returns the story-development workflow. |
| xgn_project_architecture | Describes XGN project architecture. |
| xgn_generate_ideas | Generates structured concepts for supported domains and genres. |
| xgn_evaluate_concept | Evaluates clarity, conflict, stakes and specificity using transparent heuristics. |

## Story generation in 0.10.0

The storytelling path now uses explicit genre profiles rather than sending every Indonesian request through one generic pool. Profiles provide genre-specific settings, protagonists, goals, threats, hooks, stakes and titles for Fantasy, Science Fiction, Horror, Mystery, Adventure, Romance, Comedy and Action.

The generator remains deterministic and does not require an external AI model. It is a structured creative engine, not a substitute for a language model's open-ended reasoning. Its output must still be reviewed and developed into a full story by the directing workflow.

### xgn_generate_ideas parameters

| Input | Type / limit | Description |
| --- | --- | --- |
| request | string, max 4,000 | Creative brief, story premise, characters, actions or project objective. |
| genre | string, max 120 | One primary genre or genre combination. |
| genres | array, max 10 items | Ordered genre list; assigns a genre to each idea in a batch. |
| theme | string, max 500 | Theme or creative direction. |
| medium | string, max 120 | Target medium or format. |
| domain | string, max 40 | business, technology, game, content, education or story. Automatically inferred when omitted. |
| constraints | array, max 12 items | Required creative constraints/details preserved in each premise. |
| must_include | array, max 12 items | Exact names, objects, locations or phrases required in every premise. |
| exclude | array, max 20 items | Terms/elements to exclude from generated premises. |
| seed | string, max 120 | Optional reproducible variation seed. Change it for another deterministic variation. |
| count | integer, 1–10 | Number of ideas; defaults to 5. |

Example MCP arguments:
- domain: story
- genres: Fantasy, Science Fiction, Horror, Mystery, Adventure
- request: a horror animation about Sari, a lighthouse, fear of the sea, and a voice on the radio
- must_include: Sari, lighthouse, fear of the sea, voice on the radio
- exclude: vampire
- count: 5
- seed: episode-01-concepts

The response includes required brief elements, per-idea validation, and batch checks for unique titles/hooks and preservation of required elements. These are deterministic string-level checks, not semantic originality guarantees.

## Reliability and safeguards

- /mcp accepts POST, GET and DELETE.
- POST requests must use application/json.
- Request bodies are limited to 64 KiB.
- Tool inputs have explicit length and array-size limits.
- Unsupported methods return 405; unknown routes return 404.
- Responses include Cache-Control: no-store, X-Content-Type-Options: nosniff and Referrer-Policy: no-referrer.
- The service is stateless and does not persist MCP sessions.

These safeguards do not replace rate limiting, abuse monitoring or authentication for private deployments.

## Development and validation

Requirements: Node.js 24 and npm.

Run npm ci, node --check src/index.js, and npm test.

GitHub Actions CI runs syntax validation and regression tests on pushes and pull requests. Deployment remains a separate, manually triggered Cloudflare workflow.

## Release history

- **0.10.0 (proposed)** — genre-specific Indonesian/English story profiles, explicit genre batches, required brief elements, constraints, exclusions, deterministic seed control, batch uniqueness checks and automated regression tests.
- **0.9.0** — creative concept evaluation and initial universal request understanding.
- **0.8.0** — request size and field-length limits, content-type enforcement and security response headers.
- **0.7.0** — domain-aware generation and Indonesian localization.
- **0.6.0** — blended-genre profiles and diversity-aware generation.
- **0.5.0** — initial production MCP deployment.

Historical deployment identity:
- Cloudflare Version ID: 05a378df-7b26-4d64-809d-42e170bd2b80
- Source commit: e084ee77b7031a10a46ea2d1731d82ce81607728

A Cloudflare Version ID identifies a deployed Worker version; a Git commit SHA identifies source history. They are different identifiers.
