import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

let requestId = 0;

async function mcp(method, params = {}) {
  const id = ++requestId;
  const response = await worker.fetch(new Request("https://xgn.test/mcp", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "accept": "application/json, text/event-stream"
    },
    body: JSON.stringify({ jsonrpc: "2.0", id, method, params })
  }));
  assert.equal(response.status, 200, "MCP request should return HTTP 200");
  const body = await response.text();
  const dataLine = body.split(/\r?\n/).find(line => line.startsWith("data:"));
  return JSON.parse(dataLine ? dataLine.slice(5).trim() : body);
}

async function callTool(name, args = {}) {
  const result = await mcp("tools/call", { name, arguments: args });
  assert.ok(result.result?.content?.[0]?.text, "tool should return text content");
  return JSON.parse(result.result.content[0].text);
}

test("MCP initializes and reports XGN 0.10.0", async () => {
  const result = await mcp("initialize", {
    protocolVersion: "2025-03-26",
    capabilities: {},
    clientInfo: { name: "xgn-regression-tests", version: "1.0.0" }
  });
  assert.equal(result.result?.serverInfo?.name, "xgn-creative-intelligence");
  const status = await callTool("xgn_status");
  assert.equal(status.version, "0.10.0");
  assert.equal(status.status, "operational");
});

test("story batch respects explicit genres and differentiates titles, hooks and conflicts", async () => {
  const result = await callTool("xgn_generate_ideas", {
    domain: "story",
    genres: ["Fantasi", "Fiksi Ilmiah", "Horor", "Misteri", "Petualangan"],
    request: "Buat lima ide cerita animasi dengan konflik yang konkret.",
    count: 5,
    seed: "regression-diversity-01"
  });
  assert.equal(result.total_ideas, 5);
  assert.deepEqual(result.ideas.map(idea => idea.genre), ["Fantasi", "Fiksi Ilmiah", "Horor", "Misteri", "Petualangan"]);
  for (const field of ["title_seed", "distinctive_story_hook", "central_conflict"]) {
    assert.equal(new Set(result.ideas.map(idea => idea[field])).size, 5, field + " must be unique");
  }
  assert.equal(result.batch_validation.unique_titles, true);
  assert.equal(result.batch_validation.unique_hooks, true);
});

test("brief anchors are preserved in the premise", async () => {
  const result = await callTool("xgn_generate_ideas", {
    domain: "story",
    genre: "Horor",
    request: "Buat cerita horor tentang Sari, mercusuar, rasa takut pada laut, dan suara di radio.",
    count: 1,
    seed: "regression-brief-01"
  });
  const premise = result.ideas[0].premise.toLowerCase();
  for (const required of ["sari", "mercusuar", "rasa takut pada laut", "suara di radio"]) {
    assert.ok(premise.includes(required), "premise must preserve: " + required);
  }
  assert.equal(result.ideas[0].validation.required_elements_present, true);
});

test("exclude terms are filtered from generated premise", async () => {
  const result = await callTool("xgn_generate_ideas", {
    domain: "story",
    genre: "Horor",
    request: "Buat cerita horor tentang penjaga mercusuar.",
    exclude: ["vampir"],
    count: 3,
    seed: "regression-exclude-01"
  });
  for (const idea of result.ideas) {
    assert.equal(idea.premise.toLowerCase().includes("vampir"), false);
    assert.equal(idea.validation.excluded_terms_absent, true);
  }
});

test("same seed is reproducible and a changed seed changes variation", async () => {
  const args = {
    domain: "story",
    genre: "Misteri",
    request: "Buat cerita misteri di museum dengan petunjuk yang adil.",
    count: 2,
    seed: "same-seed"
  };
  const first = await callTool("xgn_generate_ideas", args);
  const repeated = await callTool("xgn_generate_ideas", args);
  const changed = await callTool("xgn_generate_ideas", { ...args, seed: "different-seed" });
  assert.deepEqual(first.ideas, repeated.ideas);
  assert.notDeepEqual(first.ideas, changed.ideas);
});
