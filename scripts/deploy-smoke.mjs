import assert from "node:assert/strict";

const endpoint = process.env.XGN_MCP_ENDPOINT || "https://xgn-creative-intelligence.obiabdi26.workers.dev/mcp";
let id = 0;

async function rpc(method, params = {}) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "accept": "application/json, text/event-stream"
    },
    body: JSON.stringify({ jsonrpc: "2.0", id: ++id, method, params })
  });
  const raw = await response.text();
  assert.equal(response.status, 200, "MCP HTTP " + response.status + ": " + raw);
  const dataLine = raw.split(/\r?\n/).find(line => line.startsWith("data:"));
  const payload = JSON.parse(dataLine ? dataLine.slice(5).trim() : raw);
  assert.equal(payload.error, undefined, JSON.stringify(payload.error));
  return payload;
}

async function callTool(name, args = {}) {
  const response = await rpc("tools/call", { name, arguments: args });
  const text = response.result?.content?.find(item => item.type === "text")?.text;
  assert.ok(text, "Missing text result from " + name);
  return JSON.parse(text);
}

await rpc("initialize", {
  protocolVersion: "2025-03-26",
  capabilities: {},
  clientInfo: { name: "xgn-deployment-smoke-test", version: "1.0.0" }
});

const status = await callTool("xgn_status");
assert.equal(status.status, "operational");
assert.equal(status.version, "0.10.0");

const listing = await rpc("tools/list");
const names = listing.result?.tools?.map(tool => tool.name) || [];
assert.ok(names.includes("xgn_generate_ideas"), "xgn_generate_ideas is not registered");
assert.ok(names.includes("xgn_evaluate_concept"), "xgn_evaluate_concept is not registered");

const generated = await callTool("xgn_generate_ideas", {
  domain: "story",
  genre: "Horor",
  request: "Buat cerita horor tentang Sari, mercusuar, rasa takut pada laut, dan suara di radio.",
  must_include: ["Sari", "mercusuar", "rasa takut pada laut", "suara di radio"],
  exclude: ["vampir"],
  count: 1,
  seed: "deployment-smoke-0.10.0"
});
assert.equal(generated.version, "0.10.0");
const premise = generated.ideas?.[0]?.premise?.toLowerCase() || "";
for (const term of ["sari", "mercusuar", "rasa takut pada laut", "suara di radio"]) {
  assert.ok(premise.includes(term), "Generated premise omitted required term: " + term);
}
assert.equal(generated.ideas[0].validation.required_elements_present, true);
console.log("XGN 0.10.0 live MCP smoke test passed.");
