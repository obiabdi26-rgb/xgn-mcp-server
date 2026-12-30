
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";

const XGN_VERSION = "0.4.0";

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

  // XGN 0.4.0 - Structured Internal Creative Engine

  const genreList = [
    "Comedy", "Drama", "Fantasy", "Science Fiction",
    "Adventure", "Horror", "Mystery", "Crime",
    "Romance", "Historical", "Slice of Life",
    "Survival", "Social Experiment", "Documentary",
    "Educational", "Psychological", "Satire",
    "Mythology", "Family", "Absurdist",
    "Action", "Thriller", "Musical", "Sports",
    "Political", "Western", "Biographical"
  ];

  const domainPatterns = [
    {
      keys: ["friend", "friendship", "persahabatan", "teman"],
      conflicts: [
        "Two close friends want different futures and must decide whether their friendship can survive the change.",
        "A misunderstanding between friends grows when neither is willing to admit what they really feel.",
        "A group of friends discovers that each member has a different idea of loyalty."
      ],
      settings: ["a familiar neighborhood", "a school community", "a small town"]
    },
    {
      keys: ["family", "keluarga", "saudara", "parent", "orang tua"],
      conflicts: [
        "A family must reconsider an old rule when it begins harming the people it was meant to protect.",
        "Different generations disagree about what makes a successful life.",
        "A family secret forces its members to reconsider their memories of one another."
      ],
      settings: ["a family home", "a family business", "a neighborhood shaped by generations"]
    },
    {
      keys: ["school", "sekolah", "student", "pelajar", "teacher", "guru"],
      conflicts: [
        "A student challenges a school tradition that everyone else has accepted without question.",
        "A group project reveals unexpected differences in ambition, responsibility and trust.",
        "A seemingly ordinary school competition changes how students see one another."
      ],
      settings: ["a public school", "a student club", "a school community"]
    },
    {
      keys: ["work", "job", "career", "kerja", "pekerjaan", "bisnis", "business"],
      conflicts: [
        "A small team must choose between protecting its reputation and admitting a serious mistake.",
        "An ambitious newcomer changes the balance of a workplace.",
        "A struggling business must find a new purpose without losing the people who built it."
      ],
      settings: ["a family-owned business", "a small workplace", "a growing company"]
    },
    {
      keys: ["survival", "bertahan", "bencana", "disaster", "island", "pulau"],
      conflicts: [
        "A group with different skills must cooperate when its usual systems of support disappear.",
        "A difficult survival decision creates disagreement about whose needs should come first.",
        "A resource shortage forces a community to rethink how it shares responsibility."
      ],
      settings: ["an isolated island", "a remote settlement", "an unfamiliar wilderness"]
    },
    {
      keys: ["history", "sejarah", "historical", "masa lalu"],
      conflicts: [
        "An individual becomes caught between personal loyalty and a major historical change.",
        "A community struggles to preserve its identity as a new era approaches.",
        "A forgotten contribution challenges the accepted account of an important event."
      ],
      settings: ["a historical trading town", "a changing kingdom", "a community during a turning point"]
    },
    {
      keys: ["science", "sains", "technology", "teknologi", "robot", "future", "masa depan"],
      conflicts: [
        "A useful invention produces consequences its creators never considered.",
        "A community must decide how much control it should give to a new technology.",
        "An experiment challenges the boundary between a scientific achievement and a moral responsibility."
      ],
      settings: ["a research facility", "a future settlement", "a technology-driven community"]
    },
    {
      keys: ["sport", "sports", "olahraga", "competition", "kompetisi", "tournament", "turnamen"],
      conflicts: [
        "An underdog team must decide what it is willing to sacrifice to compete.",
        "A talented competitor learns that individual success can damage a team's trust.",
        "An unusual competition changes the meaning of winning for its participants."
      ],
      settings: ["a local sports club", "a regional tournament", "a community training ground"]
    },
    {
      keys: ["romance", "love", "cinta", "relationship", "hubungan"],
      conflicts: [
        "Two people with different priorities must decide whether affection is enough to build a future together.",
        "A relationship changes when an old assumption is finally questioned.",
        "Two people struggle to balance personal ambitions with their growing attachment."
      ],
      settings: ["a familiar town", "a shared workplace", "a community gathering place"]
    }
  ];

  const generalConflicts = [
    "A personal ambition creates tension between individual freedom and collective responsibility.",
    "An unexpected opportunity forces a character to reconsider a long-held belief.",
    "A seemingly minor decision produces consequences across an entire community.",
    "Two people with incompatible methods must work toward a shared objective.",
    "A forgotten promise becomes important when circumstances change.",
    "A new tradition challenges the values of an established community.",
    "A character discovers that achieving a goal may require giving up something equally important.",
    "A public disagreement reveals a private struggle that has remained hidden.",
    "A group must decide whether preserving the past is worth limiting its future.",
    "An unusual event exposes competing interpretations of the same truth.",
    "A simple plan becomes complicated when people interpret success differently.",
    "A character must take responsibility for a choice that affected others."
  ];

  const settings = [
    "a close-knit neighborhood",
    "a busy public marketplace",
    "a remote coastal community",
    "a small independent workshop",
    "a traveling group",
    "an unfamiliar island",
    "a rapidly changing town",
    "a community with an unusual custom",
    "a shared residential building",
    "a place undergoing a major transformation",
    "a fictional kingdom",
    "a future settlement",
    "a rural community",
    "a public institution"
  ];

  const characterRoles = [
    "an inexperienced but determined newcomer",
    "a respected person hiding a serious doubt",
    "a practical thinker with an ambitious dream",
    "a creative outsider who questions accepted rules",
    "a loyal friend struggling with personal ambition",
    "a reluctant leader who prefers working behind the scenes",
    "a person trying to repair a damaged relationship",
    "a talented individual who fears disappointing others",
    "a quiet observer who notices what everyone else overlooks",
    "a former rival searching for a new purpose"
  ];

  const motivations = [
    "earn the trust of people who doubt them",
    "protect something meaningful without controlling others",
    "prove that a different approach can work",
    "repair a relationship damaged by an earlier decision",
    "find a place where they genuinely belong",
    "achieve a personal goal without abandoning their values",
    "understand why people they care about disagree",
    "create an opportunity for people who are usually overlooked",
    "discover what they truly want rather than follow expectations",
    "take responsibility for an unintended consequence"
  ];

  const obstacles = [
    "limited resources and conflicting priorities",
    "a misunderstanding that nobody wants to address",
    "a tradition that some people consider untouchable",
    "a rival with a reasonable but opposing viewpoint",
    "a lack of trust between people who need one another",
    "an unexpected consequence of an earlier decision",
    "different definitions of fairness and success",
    "pressure to choose quickly without enough information",
    "a personal weakness that becomes visible under pressure",
    "a change that affects people in unequal ways"
  ];

  const stakes = [
    "the future of an important relationship",
    "the survival of a shared project",
    "the trust of an entire community",
    "a long-awaited personal opportunity",
    "the preservation of a meaningful tradition",
    "the freedom to choose a different future",
    "the stability of a group that depends on cooperation",
    "the chance to correct an earlier mistake",
    "the reputation of someone who cannot defend themselves",
    "the balance between personal needs and collective well-being"
  ];

  const approaches = [
    "character-driven emotional development",
    "comedy emerging naturally from character differences",
    "gradual discovery and changing perspectives",
    "moral choices with consequences for several characters",
    "relationship-focused storytelling",
    "social observation through everyday situations",
    "adventure shaped by exploration and cooperation",
    "psychological tension built around uncertainty",
    "world-building through traditions and behavior",
    "a balance of humor, conflict and emotional growth",
    "multiple viewpoints that challenge the audience",
    "a non-linear structure revealing new context over time"
  ];

  const mediumNotes = {
    animation: "Use expressive visual actions, readable character silhouettes and scenes that communicate emotion through movement.",
    film: "Build the concept around visual scenes, character behavior and a clear cinematic progression.",
    novel: "Allow room for internal thoughts, detailed relationships and gradual changes in perspective.",
    comic: "Use visual storytelling, strong panel transitions and distinctive character expressions.",
    game: "Create meaningful player choices, interactive situations and consequences that affect progression.",
    roblox: "Translate the concept into playable spaces, interactive objectives, character roles and cooperative or competitive systems.",
    stickman: "Use clear physical actions, readable poses, visual humor and environments that can be communicated simply.",
    documentary: "Ground the concept in observable situations, credible context and multiple perspectives.",
    podcast: "Use dialogue, sound, narration and character perspective to carry the development.",
    theatre: "Prioritize playable conflict, dialogue, staging and relationships that can be performed live."
  };

  function normalize(value) {
    return String(value || "").toLowerCase().trim();
  }

  function containsAny(text, keywords) {
    return keywords.some(keyword => text.includes(keyword));
  }

  function createIdeas({ request, genre, theme, medium, count }) {
    const brief = normalize([request, theme, genre, medium].join(" "));
    const isIndonesian = containsAny(brief, [
      "persahabatan", "keluarga", "cerita", "buat", "sekolah",
      "kehidupan", "perjuangan", "cinta", "teman", "masyarakat"
    ]);

    let seed = 2166136261;
    const seedText = [request, genre, theme, medium, count].join("|");

    for (let i = 0; i < seedText.length; i++) {
      seed ^= seedText.charCodeAt(i);
      seed = Math.imul(seed, 16777619);
    }

    seed >>>= 0;

    function random(max) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed % max;
    }

    function pick(list, offset = 0) {
      return list[(random(list.length) + offset) % list.length];
    }

    const matchingDomains = domainPatterns.filter(domain =>
      containsAny(brief, domain.keys)
    );

    const requestedGenre = String(genre || "").trim();
    const unrestricted = !requestedGenre ||
      ["unrestricted", "any", "all", "bebas", "apa saja"].includes(
        normalize(requestedGenre)
      );

    const ideas = [];
    const usedPremises = new Set();

    for (let i = 0; i < count; i++) {
      const domain = matchingDomains.length
        ? matchingDomains[i % matchingDomains.length]
        : null;

      const conflictPool = domain
        ? domain.conflicts
        : generalConflicts;

      const settingPool = domain
        ? domain.settings
        : settings;

      const conflict = conflictPool[
        (i + random(conflictPool.length)) % conflictPool.length
      ];

      const setting = settingPool[
        (i * 2 + random(settingPool.length)) % settingPool.length
      ];

      const character = pick(characterRoles, i);
      const motivation = pick(motivations, i * 3);
      const obstacle = pick(obstacles, i * 5);
      const stake = pick(stakes, i * 7);
      const approach = pick(approaches, i * 2);

      const selectedGenre = unrestricted
        ? genreList[(i * 7 + random(genreList.length)) % genreList.length]
        : requestedGenre;

      const actualTheme = String(theme || "").trim() ||
        (isIndonesian
          ? "Pilihan, perubahan dan hubungan antarmanusia"
          : "Choice, change and human relationships");

      const premise = isIndonesian
        ? `${character} berusaha ${motivation} di ${setting}. Namun, ${conflict.toLowerCase()} Hambatan utamanya adalah ${obstacle}, sementara yang dipertaruhkan adalah ${stake}.`
        : `${character} seeks to ${motivation} in ${setting}. However, ${conflict.toLowerCase()} The main obstacle is ${obstacle}, while what is at stake is ${stake}.`;

      let uniquePremise = premise;
      let suffix = 2;

      while (usedPremises.has(uniquePremise)) {
        uniquePremise = `${premise} [Variation ${suffix++}]`;
      }

      usedPremises.add(uniquePremise);

      const mediumKey = normalize(medium);
      const mediumNote = Object.keys(mediumNotes).find(key =>
        mediumKey.includes(key)
      );

      ideas.push({
        number: i + 1,
        title_seed: isIndonesian
          ? `Konsep ${i + 1}: ${character}`
          : `Concept ${i + 1}: ${character}`,
        genre: selectedGenre,
        theme: actualTheme,
        setting,
        main_character: character,
        character_motivation: motivation,
        central_conflict: conflict,
        main_obstacle: obstacle,
        stakes: stake,
        premise: uniquePremise,
        creative_approach: approach,
        medium: String(medium || "Any suitable medium"),
        medium_development_note: mediumNote
          ? mediumNotes[mediumNote]
          : (isIndonesian
            ? "Sesuaikan penyampaian cerita dengan karakteristik dan kemungkinan kreatif medium yang dipilih."
            : "Adapt the storytelling to the creative possibilities and characteristics of the selected medium."),
        development_direction: isIndonesian
          ? `Kembangkan akibat dari pilihan karakter, perubahan hubungan, dan dampaknya terhadap tema: ${actualTheme}.`
          : `Explore the consequences of the character's choices, changing relationships and their connection to the theme: ${actualTheme}.`
      });
    }

    return ideas;
  }

  server.tool(
    "xgn_generate_ideas",
    "Generate structured creative concepts using XGN's independent internal engine. Supports universal genres, themes, media, character motivations, conflicts and story development.",
    {
      request: z.string().optional().describe("Creative request or project objective."),
      genre: z.string().optional().describe("Any genre, subgenre, genre combination or unrestricted exploration."),
      theme: z.string().optional().describe("Story theme or subject."),
      medium: z.string().optional().describe("Any target medium, format or production type."),
      count: z.number().int().min(1).max(10).default(5).describe("Number of concepts, from 1 to 10.")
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
            engine: "XGN Structured Internal Creative Engine",
            version: XGN_VERSION,
            external_ai_required: false,
            generation_method: "Deterministic algorithmic concept construction",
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
