import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";

function createMcpServer() {
  const server = new McpServer({
    name: "xgn-creative-intelligence",
    version: "0.2.0"
  });

  server.tool("xgn_status", "Check the operational status of XGN.", {}, async () => ({
    content: [{
      type: "text",
      text: JSON.stringify({
        system: "XGN Creative Intelligence",
        status: "operational",
        version: "0.2.0",
        purpose: "Creative intelligence and project development"
      })
    }]
  }));

  server.tool("list_xgn_capabilities", "Discover the architecture and capabilities of XGN.", {}, async () => ({
    content: [{
      type: "text",
      text: JSON.stringify({
        core: "XGN - Creative Intelligence System",
        role: "Main creative foundation and central system",
        branches: {
          XGNS: "Stickman Story Director",
          XGNR: "Roblox Story Director"
        },
        production_engines: {
          xGS: "Stickman Production Engine",
          xGR: "Roblox Production Engine"
        },
        capabilities: [
          "Story ideation",
          "Genre exploration",
          "Concept development",
          "Script development",
          "Character development",
          "World building",
          "Story structure",
          "Project planning",
          "Production preparation"
        ],
        principle: "XGN supports multiple genres, formats, media and creative directions."
      }, null, 2)
    }]
  }));

  server.tool("xgn_creative_principles", "Retrieve the fundamental creative principles of XGN.", {}, async () => ({
    content: [{
      type: "text",
      text: JSON.stringify({
        principles: [
          "Creativity must not be restricted to one genre or medium.",
          "Story concepts must have distinctive identities.",
          "Explore varied themes, conflicts, settings and emotional tones.",
          "Avoid repetitive concepts and predictable story formulas.",
          "Balance comedy, drama, fantasy, everyday life, history, survival, social experiments, education and other genres.",
          "Develop characters with motivations, flaws and meaningful relationships.",
          "Build stories with clear conflicts and satisfying development.",
          "Adapt creative concepts to the intended production medium."
        ],
        idea_generation: "When asked for 10 ideas, provide 10 genuinely distinct concepts rather than variations of one premise."
      }, null, 2)
    }]
  }));

  server.tool("xgn_story_development_framework", "Retrieve the standard XGN story development framework.", {}, async () => ({
    content: [{
      type: "text",
      text: JSON.stringify({
        stages: [
          "Identify the creative objective",
          "Explore different concepts",
          "Select the strongest concept",
          "Develop the premise and central conflict",
          "Build characters and relationships",
          "Design the story structure",
          "Develop scenes and narrative progression",
          "Write and refine the script",
          "Review originality and consistency",
          "Prepare the project for its intended medium"
        ],
        output: "A coherent story concept and development plan adapted to the user's requirements."
      }, null, 2)
    }]
  }));

  server.tool("xgn_project_architecture", "Retrieve the XGN project and production architecture.", {}, async () => ({
    content: [{
      type: "text",
      text: JSON.stringify({
        main_system: "XGN",
        creative_specializations: {
          XGNS: "Stickman Story Director",
          XGNR: "Roblox Story Director"
        },
        production_engines: {
          xGS: "Stickman Production Engine",
          xGR: "Roblox Production Engine"
        },
        project_components: [
          "Project identity",
          "Story concepts",
          "Scripts",
          "Character bibles",
          "World and location references",
          "Production assets",
          "Production documentation",
          "Version history"
        ],
        architecture_rule: "XGN remains the independent central creative foundation. Its specialized branches extend its capabilities rather than restrict it."
      }, null, 2)
    }]
  }));

  return server;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      return Response.json({
        name: "XGN MCP Server",
        status: "running",
        version: "0.2.0",
        endpoint: "/mcp",
        capabilities: 5
      });
    }

    if (url.pathname !== "/mcp") {
      return new Response("Not Found", { status: 404 });
    }

    if (
      request.method !== "POST" &&
      request.method !== "GET" &&
      request.method !== "DELETE"
    ) {
      return new Response("Method Not Allowed", {
        status: 405
      });
    }

    const server = createMcpServer();

    const transport =
      new WebStandardStreamableHTTPServerTransport({
        sessionIdGenerator: undefined
      });

    await server.connect(transport);

    return transport.handleRequest(request);
  }
};
