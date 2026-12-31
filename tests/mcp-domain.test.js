import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

const endpoint = "https://xgn-test.local/mcp";

async function rpc(body) {
  const response = await worker.fetch(new Request(endpoint, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "accept": "application/json, text/event-stream"
    },
    body: JSON.stringify(body)
  }));
  const raw = await response.text();
  assert.equal(response.status, 200, `MCP HTTP status: ${response.status}; body: ${raw}`);
  if (response.headers.get("content-type")?.includes("text/event-stream")) {
    const data = raw.split("\n").find(line => line.startsWith("data:"));
    assert.ok(data, `No MCP data event: ${raw}`);
    return JSON.parse(data.slice(5).trim());
  }
  return JSON.parse(raw);
}

async function generate(domain, request) {
  await rpc({
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: {
      protocolVersion: "2025-03-26",
      capabilities: {},
      clientInfo: { name: "xgn-domain-test", version: "1.0.0" }
    }
  });
  const result = await rpc({
    jsonrpc: "2.0",
    id: 2,
    method: "tools/call",
    params: {
      name: "xgn_generate_ideas",
      arguments: { domain, request, count: 2 }
    }
  });
  assert.equal(result.error, undefined, JSON.stringify(result.error));
  const text = result.result?.content?.find(item => item.type === "text")?.text;
  assert.ok(text, `Missing tool text result: ${JSON.stringify(result)}`);
  return JSON.parse(text);
}

const cases = [
  {
    domain: "business",
    request: "Ide bisnis layanan perbaikan lokal",
    required: ["customer_problem", "target_audience", "value_proposition", "revenue_model", "validation_experiment", "key_risk"]
  },
  {
    domain: "technology",
    request: "Aplikasi Android untuk kerja offline",
    required: ["user_problem", "target_users", "core_value", "core_features", "differentiation", "mvp_scope", "technical_challenge"]
  },
  {
    domain: "game",
    request: "Game eksplorasi kooperatif",
    required: ["player_role", "core_loop", "player_objective", "signature_mechanic", "design_challenge", "platform"]
  },
  {
    domain: "content",
    request: "Konten video edukatif pendek",
    required: ["target_audience", "audience_promise", "format", "opening_hook", "call_to_action", "distribution_note"]
  },
  {
    domain: "education",
    request: "Program pembelajaran berbasis proyek",
    required: ["learner_profile", "learning_objective", "teaching_method", "learning_activity", "assessment", "expected_outcome"]
  },
  {
    domain: "story",
    request: "Cerita petualangan fantasi tentang persahabatan"
  }
];

for (const item of cases) {
  test(`MCP generates valid ${item.domain} concepts`, async () => {
    const output = await generate(item.domain, item.request);
    assert.equal(output.version, "0.9.0");
    assert.equal(output.output_language, "Indonesian", `Expected Indonesian output for: ${item.request}`);
    assert.equal(output.detected_domain, item.domain);
    assert.equal(output.total_ideas, 2);
    assert.equal(output.ideas.length, 2);
    for (const idea of output.ideas) {
      assert.equal(typeof idea, "object");
      assert.ok(Object.keys(idea).length > 5);
      if (item.domain === "story") {
        assert.ok(idea.medium_development_note, "Missing story medium development guidance");
        assert.ok(idea.development_direction, "Missing story development direction");
        assert.match(idea.development_direction, /Kembangkan akibat dari pilihan karakter/);
      } else {
        assert.match(idea.development_note, /Anggap konsep ini sebagai hipotesis awal/);
      }
      for (const field of item.required || []) {
        assert.ok(idea[field], `Missing ${field} in ${item.domain} idea`);
      }
    }
    if (item.domain === "story") {
      assert.ok(output.ideas.every(idea => idea.premise && idea.genre && idea.title_seed));
    }
  });
}


const automaticCases = [
  ["business", "Saya ingin membangun usaha jasa lokal"],
  ["technology", "Buat aplikasi Android yang tetap berjalan offline"],
  ["game", "Rancang permainan eksplorasi kooperatif"],
  ["content", "Buat ide video YouTube Shorts untuk kreator pemula"],
  ["education", "Susun program pembelajaran untuk siswa"],
  ["story", "Kembangkan cerita petualangan fantasi"]
];

for (const [expectedDomain, request] of automaticCases) {
  test(`automatically detects ${expectedDomain} from the request`, async () => {
    const output = await generate(undefined, request);
    assert.equal(output.detected_domain, expectedDomain);
    assert.equal(output.output_language, "Indonesian", `Expected Indonesian output for: ${request}`);
    assert.equal(output.ideas.length, 2);
  });
}

test("unknown explicit domain safely falls back to general generation", async () => {
  const output = await generate("unknown-domain", "Buat konsep kreatif tentang persahabatan");
  assert.equal(output.detected_domain, "general");
  assert.equal(output.ideas.length, 2);
  assert.ok(output.ideas.every(idea => idea.premise && idea.title_seed));
});

const englishCases = [
  ["business", "Create a local repair service business"],
  ["technology", "Build an offline Android application"],
  ["game", "Design a cooperative exploration game"],
  ["content", "Create short educational YouTube videos"],
  ["education", "Design a project-based learning program"],
  ["story", "Develop a fantasy adventure story about friendship"]
];

for (const [domain, request] of englishCases) {
  test(`preserves English output for ${domain} requests`, async () => {
    const output = await generate(domain, request);
    assert.equal(output.detected_domain, domain);
    assert.equal(output.output_language, "English");
    assert.equal(output.ideas.length, 2);
    if (domain === "story") {
      assert.ok(output.ideas.every(idea => idea.premise && idea.development_direction));
      assert.match(output.ideas[0].development_direction, /Explore the consequences/);
    } else {
      assert.match(output.ideas[0].development_note, /Treat this as a starting hypothesis/);
    }
  });
}

test("root health endpoint reports the current server version", async () => {
  const response = await worker.fetch(new Request("https://xgn-test.local/"));
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.name, "XGN MCP Server");
  assert.equal(body.status, "running");
  assert.equal(body.version, "0.9.0");
  assert.equal(body.endpoint, "/mcp");
  assert.equal(body.capabilities, 7);
});

test("unknown routes and unsupported HTTP methods are rejected", async () => {
  const missing = await worker.fetch(new Request("https://xgn-test.local/not-found"));
  assert.equal(missing.status, 404);
  const unsupported = await worker.fetch(new Request("https://xgn-test.local/mcp", { method: "PUT" }));
  assert.equal(unsupported.status, 405);
});


test("Indonesian story generation localizes narrative fields and genre labels", async () => {
  const output = await generate("story", "Tolong buat cerita fantasi tentang persahabatan dan petualangan");
  assert.equal(output.output_language, "Indonesian");
  assert.equal(output.detected_domain, "story");
  for (const idea of output.ideas) {
    assert.match(idea.genre, /Fantasi|Fiksi Ilmiah|Horor|Misteri|Petualangan|Romansa|Komedi|Aksi/);
    assert.match(idea.premise, /berusaha|Namun|Hambatan utamanya/);
    assert.match(idea.atmosphere, /suasana khas/);
    assert.match(idea.creative_approach, /penceritaan|perkembangan|pengungkapan|pilihan moral|petualangan|ketegangan|pembangunan|perpaduan/);
    assert.match(idea.development_direction, /Kembangkan akibat dari pilihan karakter/);
    assert.match(idea.medium_development_note, /Sesuaikan penyampaian cerita/);
    assert.doesNotMatch(idea.premise, /seeks to|However|The main obstacle/i);
  }
});

test("Indonesian story localization also works for plain-language requests", async () => {
  const output = await generate("story", "Saya ingin mengembangkan cerita tentang keluarga dan kehidupan di desa");
  assert.equal(output.output_language, "Indonesian");
  assert.ok(output.ideas.every(idea => /berusaha/.test(idea.premise) && /Fantasi|Fiksi Ilmiah|Horor|Misteri|Petualangan|Romansa|Komedi|Aksi/.test(idea.genre)));
});


test("MCP endpoint rejects non-JSON POST content types", async () => {
  const response = await worker.fetch(new Request(endpoint, {
    method: "POST",
    headers: { "content-type": "text/plain" },
    body: "not-json"
  }));
  assert.equal(response.status, 415);
  assert.match(await response.text(), /application\/json/);
});

test("MCP endpoint rejects request bodies larger than 64 KiB", async () => {
  const response = await worker.fetch(new Request(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ padding: "x".repeat(65540) })
  }));
  assert.equal(response.status, 413);
});

test("MCP endpoint returns security and no-cache headers", async () => {
  const response = await worker.fetch(new Request(endpoint, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "accept": "application/json, text/event-stream"
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: {
        protocolVersion: "2025-03-26",
        capabilities: {},
        clientInfo: { name: "xgn-security-test", version: "1.0.0" }
      }
    })
  }));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("referrer-policy"), "no-referrer");
});


test("XGN multi-role orchestration returns roadmap and quality review", async () => {
  await rpc({
    jsonrpc: "2.0", id: 1, method: "initialize",
    params: { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "xgn-orchestration-test", version: "1.0.0" } }
  });
  const result = await rpc({
    jsonrpc: "2.0", id: 2, method: "tools/call",
    params: { name: "xgn_orchestrate_project", arguments: {
      request: "Buat platform belajar kreatif untuk pelajar sekolah",
      domain: "education",
      count: 2
    } }
  });
  assert.equal(result.error, undefined, JSON.stringify(result.error));
  const raw = result.result?.content?.find(item => item.type === "text")?.text;
  assert.ok(raw, "Missing orchestration output");
  const output = JSON.parse(raw);
  assert.equal(output.version, "0.9.0");
  assert.equal(output.detected_domain, "education");
  assert.equal(output.agent_sequence.length, 4);
  assert.equal(output.concept_options.length, 2);
  assert.equal(output.execution_roadmap.length, 5);
  assert.ok(output.quality_review.risks.length >= 1);
  assert.equal(output.persistence.enabled, false);
});
