
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";

const XGN_VERSION = "0.3.0";

function createMcpServer() {
  const server = new McpServer({
    name: "xgn-creative-intelligence",
    version: XGN_VERSION
  });

  server.tool("xgn_status", "Check the operational status of XGN.", {}, async () => ({
    content: [{
      type: "text",
      text: JSON.stringify({
        system: "XGN Creative Intelligence",
        status: "operational",
        version: XGN_VERSION,
        core: "Independent Universal Creative Intelligence",
        architecture: ["Independent", "Open", "Sovereign"],
        external_ai: "Optional"
      }, null, 2)
    }]
  }));

  server.tool("list_xgn_capabilities", "Discover XGN architecture and capabilities.", {}, async () => ({
    content: [{
      type: "text",
      text: JSON.stringify({
        core: "XGN Universal Creative Intelligence",
        role: "Independent central creative foundation",
        branches: {
          XGNS: "Stickman Story Director",
          XGNR: "Roblox Story Director"
        },
        production_engines: {
          xGS: "Stickman Production Engine",
          xGR: "Roblox Production Engine"
        },
        capabilities: [
          "Universal idea generation",
          "Genre and subgenre exploration",
          "Genre blending",
          "Concept development",
          "Character development",
          "World building",
          "Story structure",
          "Script development",
          "Project planning",
          "Cross-medium adaptation"
        ],
        architecture: "XGN remains independent and is not restricted to a particular genre, medium or external AI provider."
      }, null, 2)
    }]
  }));

  server.tool("xgn_creative_principles", "Retrieve XGN creative principles.", {}, async () => ({
    content: [{
      type: "text",
      text: JSON.stringify({
        principles: [
          "No genre restrictions.",
          "No medium restrictions.",
          "Every concept must have a distinctive identity.",
          "Explore varied themes, conflicts, settings and emotional tones.",
          "Avoid repetitive concepts and predictable formulas.",
          "Support single genres, blended genres and genre-free concepts.",
          "Characters must have motivations, flaws and meaningful relationships.",
          "Stories need meaningful conflicts and development.",
          "Adapt concepts to the requested medium.",
          "Preserve creative independence from external AI."
        ],
        idea_generation: "Every requested idea should have a distinct premise, conflict or creative identity."
      }, null, 2)
    }]
  }));

  server.tool("xgn_story_development_framework", "Retrieve the XGN story development framework.", {}, async () => ({
    content: [{
      type: "text",
      text: JSON.stringify({
        stages: [
          "Identify the creative objective",
          "Explore concepts without genre restrictions",
          "Select promising directions",
          "Develop premise and central conflict",
          "Build characters and relationships",
          "Design story structure",
          "Develop scenes and progression",
          "Write and refine scripts",
          "Review originality and consistency",
          "Prepare for the intended medium"
        ]
      }, null, 2)
    }]
  }));

  server.tool("xgn_project_architecture", "Retrieve XGN project architecture.", {}, async () => ({
    content: [{
      type: "text",
      text: JSON.stringify({
        main_system: "XGN",
        architecture_principles: [
          "Independent",
          "Open",
          "Sovereign"
        ],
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
          "World references",
          "Production assets",
          "Documentation",
          "Version history"
        ],
        rule: "Branches extend XGN and never restrict its universal creative foundation."
      }, null, 2)
    }]
  }));

  // Internal creative idea engine
  const genres = [
    "Comedy", "Drama", "Fantasy", "Science Fiction",
    "Adventure", "Horror", "Mystery", "Crime",
    "Romance", "Historical", "Slice of Life",
    "Survival", "Social Experiment", "Documentary",
    "Educational", "Psychological", "Satire",
    "Mythology", "Family", "Absurdist"
  ];

  const conflicts = [
    "A personal ambition clashes with family expectations",
    "An unexpected discovery changes an ordinary life",
    "A community must decide what is fair",
    "Two rivals are forced to cooperate",
    "A small mistake creates increasingly unusual consequences",
    "A forgotten promise returns to affect the present",
    "A new opportunity creates an unexpected moral dilemma",
    "A group must adapt to an unfamiliar environment",
    "A character questions a belief they have always trusted",
    "An unusual competition reveals hidden relationships"
  ];

  const settings = [
    "A small neighborhood",
    "An isolated island",
    "A crowded school",
    "A traveling community",
    "An unfamiliar kingdom",
    "A changing modern city",
    "A remote research station",
    "A family-owned business",
    "A distant future settlement",
    "An ordinary town with an unusual tradition"
  ];

  const approaches = [
    "Character-driven and emotionally grounded",
    "Fast-paced with surprising consequences",
    "Lighthearted with meaningful undertones",
    "Thought-provoking and socially relevant",
    "Imaginative with unusual world rules",
    "Intimate and focused on relationships",
    "Exploratory and discovery-driven",
    "Morally complex with competing perspectives",
    "Observational and rooted in everyday life",
    "Experimental with unconventional storytelling"
  ];

  function createIdeas({ request, genre, theme, medium, count }) {
    const seedText = [request, genre, theme, medium].join("|");
    let seed = 0;

    for (let i = 0; i < seedText.length; i++) {
      seed = (seed * 31 + seedText.charCodeAt(i)) >>> 0;
    }

    function random(max) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed % max;
    }

    const results = [];

    for (let i = 0; i < count; i++) {
      const genreChoice = genre?.trim()
        ? genre
        : genres[(i + random(genres.length)) % genres.length];

      const conflict = conflicts[(i + random(conflicts.length)) % conflicts.length];
      const setting = settings[(i * 3 + random(settings.length)) % settings.length];
      const approach = approaches[(i * 5 + random(approaches.length)) % approaches.length];

      results.push({
        number: i + 1,
        genre: genreChoice,
        theme: theme?.trim() || "Open creative exploration",
        premise: `${conflict} in ${setting}.`,
        creative_approach: approach,
        medium: medium?.trim() || "Any suitable medium",
        development_note: `Explore the consequences of the central conflict through ${approach.toLowerCase()}.`
      });
    }

    return results;
  }

  server.tool(
    "xgn_generate_ideas",
    "Generate diverse creative concepts using XGN's independent internal idea engine. Supports any genre, blended genres, themes and media.",
    {
      request: z.string().optional().describe("Creative request or project objective."),
      genre: z.string().optional().describe("Any genre, subgenre, genre combination or leave empty for unrestricted exploration."),
      theme: z.string().optional().describe("Story theme or subject."),
      medium: z.string().optional().describe("Target medium such as novel, film, animation, game, comic or any other format."),
      count: z.number().int().min(1).max(10).default(5).describe("Number of concepts to generate, from 1 to 10.")
    },
    async ({ request = "", genre, theme, medium, count = 5 }) => {
      const ideas = createIdeas({
        request,
        genre,
        theme,
        medium,
        count
      });

      return {
        content: [{
          type: "text",
          text: JSON.stringify({
            system: "XGN Universal Creative Intelligence",
            engine: "Internal Idea Engine",
            external_ai_required: false,
            request,
            total_ideas: ideas.length,
            ideas
          }, null, 2)
        }]
      };
    }
  );

  return server;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      return Response.json({
        name: "XGN MCP Server",
        status: "running",
        version: XGN_VERSION,
        endpoint: "/mcp",
        capabilities: 6
      });
    }

    if (url.pathname !== "/mcp") {
      return new Response("Not Found", { status: 404 });
    }

    if (!["POST", "GET", "DELETE"].includes(request.method)) {
      return new Response("Method Not Allowed", { status: 405 });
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
