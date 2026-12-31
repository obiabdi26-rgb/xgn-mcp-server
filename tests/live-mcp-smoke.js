import test from "node:assert/strict";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const endpoint = process.env.XGN_MCP_URL;
if (!endpoint) throw new Error("XGN_MCP_URL is required");

const expectedTools = [
  "xgn_status",
  "list_xgn_capabilities",
  "xgn_creative_principles",
  "xgn_story_development_framework",
  "xgn_project_architecture",
  "xgn_generate_ideas",
  "xgn_orchestrate_project"
];

const client = new Client({ name: "xgn-production-smoke-test", version: "1.0.0" });
const transport = new StreamableHTTPClientTransport(new URL(endpoint));

function readText(result, label) {
  test.notEqual(result.isError, true, `${label} returned an MCP tool error: ${JSON.stringify(result)}`);
  const item = result.content?.find(entry => entry.type === "text");
  test.ok(item?.text, `${label} returned no text content`);
  return item.text;
}

try {
  await client.connect(transport);
  const { tools } = await client.listTools();
  const actualTools = tools.map(tool => tool.name).sort();
  test.deepEqual(actualTools, [...expectedTools].sort(), "Production tools/list does not match the expected seven tools");

  const status = JSON.parse(readText(await client.callTool({ name: "xgn_status", arguments: {} }), "xgn_status"));
  test.equal(status.status, "operational");
  test.equal(status.version, "0.9.0");

  for (const name of [
    "list_xgn_capabilities",
    "xgn_creative_principles",
    "xgn_story_development_framework",
    "xgn_project_architecture"
  ]) {
    readText(await client.callTool({ name, arguments: {} }), name);
  }

  const generated = JSON.parse(readText(await client.callTool({
    name: "xgn_generate_ideas",
    arguments: {
      request: "Buat cerita petualangan tentang persahabatan",
      domain: "story",
      count: 1
    }
  }), "xgn_generate_ideas"));

  test.equal(generated.version, "0.9.0");
  test.equal(generated.detected_domain, "story");
  test.equal(generated.output_language, "Indonesian");
  test.equal(generated.total_ideas, 1);
  test.ok(generated.ideas[0]?.premise);

  const orchestrated = JSON.parse(readText(await client.callTool({
    name: "xgn_orchestrate_project",
    arguments: {
      request: "Buat platform belajar kreatif untuk pelajar",
      domain: "education",
      count: 1
    }
  }), "xgn_orchestrate_project"));
  test.equal(orchestrated.version, "0.9.0");
  test.equal(orchestrated.detected_domain, "education");
  test.equal(orchestrated.agent_sequence.length, 4);
  test.equal(orchestrated.execution_roadmap.length, 5);
  test.equal(orchestrated.quality_review.risks.length > 0, true);

  process.stdout.write(JSON.stringify({
    result: "PASS",
    endpoint,
    server_version: status.version,
    protocol: "Streamable HTTP",
    initialize: "PASS",
    tools_list: "PASS",
    tools_discovered: actualTools,
    tools_called: expectedTools,
    story_generation: "PASS",
    project_orchestration: "PASS"
  }, null, 2) + "\n");
} finally {
  await client.close();
}
