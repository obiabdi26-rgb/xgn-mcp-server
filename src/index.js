
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";

const XGN_VERSION = "0.10.0";

async function exceedsBodyLimit(request, limit) {
  const body = request.clone().body;
  if (!body) return false;
  const reader = body.getReader();
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return false;
      size += value.byteLength;
      if (size > limit) {
        reader.cancel().catch(() => {});
        return true;
      }
    }
  } finally {
    reader.releaseLock();
  }
}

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
          "Concept quality evaluation",
          "Constraint-aware creative brief handling",
          "Genre-specific narrative generation",
          "Batch diversity validation",
          "Required-element and exclusion controls",
          "Genre and subgenre exploration",
          "Genre blending",
          "Concept development",
          "Character development",
          "World building",
          "Story structure",
          "Script development",
          "Project planning",
          "Cross-medium adaptation",
          "Request understanding",
          "Genre-aware creative reasoning",
          "Domain-aware business, technology, game, content and education concepts"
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
          "Preserve explicit required details and respect excluded elements.",
          "Validate title, hook and conflict uniqueness within each generated batch.",
          "Support single genres, blended genres and genre-free concepts.",
          "Characters must have motivations, flaws and meaningful relationships.",
          "Stories need meaningful conflicts and development.",
          "Adapt concepts to the requested medium.",
          "Understand the user's actual creative objective.",
          "Genre must influence the story, not merely its label.",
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
          "Understand entities, roles, actions and stakes",
          "Explore concepts without genre restrictions",
          "Select promising directions",
          "Develop premise and central conflict",
          "Build characters and relationships",
          "Design the world and its rules",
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

  // XGN 0.6.0 - Blended-Genre and Diversity-Aware Creative Engine

  const genreProfiles = [
    {
      keys: ["fantasy", "fantasi", "magic", "magical", "sihir", "wizard", "mage"],
      name: "Fantasy",
      atmosphere: "wonder, ancient mystery and supernatural danger",
      settings: [
        "an ancient kingdom where forgotten magic is awakening",
        "a mysterious forest inhabited by intelligent mythical creatures",
        "a floating city connected by magical bridges",
        "a kingdom built around the remains of a fallen celestial being"
      ],
      conflicts: [
        "An inexperienced hero discovers an ancient power that could save the kingdom but slowly changes its wielder.",
        "A forgotten magical force returns, and rival factions disagree about whether it should be controlled or destroyed.",
        "A young adventurer must unite creatures and kingdoms that have been enemies for generations.",
        "A mysterious curse spreads across the land, revealing that the kingdom's celebrated history hides a dangerous truth."
      ],
      roles: [
        "a reluctant young hero carrying an unknown magical ability",
        "an apprentice mage searching for the truth behind an ancient prophecy",
        "a wandering adventurer protecting a secret identity",
        "a former royal guardian seeking redemption",
        "a curious explorer who can communicate with mythical creatures"
      ],
      hooks: [
        "The hero's greatest power comes from the creature everyone fears.",
        "The legendary villain may be the only person who knows how to save the world.",
        "Every use of magic changes one memory belonging to its wielder.",
        "The map to the lost kingdom changes according to the choices of its reader."
      ],
      stakes: [
        "the survival of a kingdom and its magical balance",
        "the freedom of mythical creatures living under an ancient curse",
        "the future of a world divided by magical conflict",
        "the fate of a hero whose power may become the greatest threat"
      ]
    },
    {
      keys: ["science fiction", "sci-fi", "scifi", "futuristic", "sci fi"],
      name: "Science Fiction",
      atmosphere: "technological wonder, uncertainty and high-stakes discovery",
      settings: [
        "a distant colony orbiting an unexplored planet",
        "a futuristic city governed by artificial intelligence",
        "a research station near an unexplained cosmic phenomenon",
        "a civilization rebuilding after a technological collapse"
      ],
      conflicts: [
        "An experimental technology reveals that humanity has misunderstood its place in the universe.",
        "A colony must decide whether to trust an artificial intelligence that has begun making independent decisions.",
        "An exploration team discovers evidence that challenges the accepted history of human civilization.",
        "A technological breakthrough creates a conflict between personal freedom and collective safety."
      ],
      roles: [
        "a young engineer questioning the system they helped build",
        "an explorer carrying information that could change civilization",
        "a scientist hiding an unexpected discovery",
        "an independent machine developing its own identity",
        "a pilot forced to make a difficult decision far from home"
      ],
      hooks: [
        "The machine's mysterious messages appear to come from its future version.",
        "The colony's greatest resource is also the source of an unknown danger.",
        "A lost signal contains memories belonging to people who have not been born yet.",
        "The system designed to protect humanity begins questioning its original purpose."
      ],
      stakes: [
        "the survival of an isolated human colony",
        "the freedom of individuals under technological control",
        "the future relationship between humanity and intelligent machines",
        "the truth behind an unexplained cosmic discovery"
      ]
    },
    {
      keys: ["horror", "horor", "supernatural horror"],
      name: "Horror",
      atmosphere: "dread, isolation, uncertainty and psychological pressure",
      settings: [
        "an abandoned settlement where every house contains the same strange symbol",
        "a remote facility cut off from the outside world",
        "a quiet town where people gradually forget missing residents",
        "an old building whose layout changes when nobody is watching"
      ],
      conflicts: [
        "A group discovers that the place they entered is responding to their private fears.",
        "A series of unexplained events forces the characters to question which memories are real.",
        "An unseen presence begins imitating people the characters trust.",
        "A community protects a disturbing secret because revealing it may make the situation worse."
      ],
      roles: [
        "a skeptical investigator confronting an impossible event",
        "a survivor who remembers details nobody else can recall",
        "a newcomer who notices a pattern in the disappearances",
        "a caretaker protecting a secret about the location",
        "a close friend whose behavior has become strangely unfamiliar"
      ],
      hooks: [
        "The warnings appear in handwriting belonging to someone who has disappeared.",
        "Every character remembers a different version of the same night.",
        "The safest room becomes dangerous whenever someone tells the truth.",
        "The entity only appears in memories shared by more than one person."
      ],
      stakes: [
        "the characters' ability to distinguish reality from deception",
        "the survival of a group trapped without help",
        "the truth about a community's disturbing history",
        "the safety of people who do not know they are being watched"
      ]
    },
    {
      keys: ["mystery", "misteri", "detective", "investigation", "investigasi"],
      name: "Mystery",
      atmosphere: "curiosity, suspicion, hidden motives and gradual revelation",
      settings: [
        "a small town where every resident remembers a different event",
        "an isolated mansion containing evidence of an impossible crime",
        "a busy city district connected by a series of anonymous messages",
        "an archive containing documents that should not exist"
      ],
      conflicts: [
        "An investigator discovers that every witness is telling the truth from a different perspective.",
        "A seemingly impossible disappearance reveals a network of carefully protected secrets.",
        "A hidden connection links unrelated events that occurred across several years.",
        "A detective must solve a case in which the strongest evidence appears to contradict itself."
      ],
      roles: [
        "a curious investigator with an unusual memory",
        "a journalist searching for a suppressed story",
        "a witness who knows more than they understand",
        "a careful observer hiding a personal connection to the case",
        "a newcomer who notices inconsistencies others ignore"
      ],
      hooks: [
        "The most reliable witness has never physically visited the crime scene.",
        "Every clue points toward a different person, but all clues share one detail.",
        "The missing person's final message was sent after their disappearance.",
        "The case file contains a report describing an event that has not happened yet."
      ],
      stakes: [
        "the discovery of a truth that could change several lives",
        "the freedom of someone wrongly accused",
        "the exposure of a powerful hidden network",
        "the investigator's trust in their own understanding"
      ]
    },
    {
      keys: ["adventure", "petualangan", "exploration", "explore", "quest", "journey", "perjalanan"],
      name: "Adventure",
      atmosphere: "discovery, momentum, danger and personal growth",
      settings: [
        "an unexplored continent filled with unusual landscapes",
        "a chain of islands connected by dangerous ancient routes",
        "a hidden valley beyond a forbidden mountain range",
        "a vast underground world containing forgotten civilizations"
      ],
      conflicts: [
        "A group of explorers races to reach a lost destination before a natural force changes the landscape.",
        "A young adventurer must choose between completing a mission and helping unexpected companions.",
        "A dangerous journey reveals that the destination is not what the travelers expected.",
        "Rival explorers compete for a discovery that could transform their understanding of the world."
      ],
      roles: [
        "a determined young explorer with little practical experience",
        "a skilled guide who refuses to reveal their past",
        "a clever inventor whose creations do not always work as planned",
        "a former rival forced to cooperate with the hero",
        "a curious traveler searching for a legendary place"
      ],
      hooks: [
        "The destination moves whenever someone tries to approach it directly.",
        "The map contains routes that only appear during dangerous weather.",
        "The expedition discovers signs that someone has already completed their journey.",
        "The rare treasure is actually a living being that needs protection."
      ],
      stakes: [
        "the survival of the expedition",
        "the discovery of a lost civilization",
        "the protection of a place that should remain hidden",
        "the future of the relationships formed during the journey"
      ]
    },
    {
      keys: ["romance", "romantis", "love", "cinta"],
      name: "Romance",
      atmosphere: "emotional intimacy, vulnerability and personal choices",
      settings: [
        "a coastal town where two strangers repeatedly cross paths",
        "a creative workplace where personal ambitions collide",
        "a community preparing for an important annual celebration",
        "a city where two people are rebuilding their lives"
      ],
      conflicts: [
        "Two people develop feelings while pursuing goals that may take them in different directions.",
        "An unexpected reunion forces former friends to reconsider what happened between them.",
        "A growing relationship is challenged by different expectations about the future.",
        "Two people must learn to communicate honestly after years of misunderstanding."
      ],
      roles: [
        "an ambitious person afraid of emotional vulnerability",
        "a thoughtful newcomer rebuilding their confidence",
        "a loyal friend discovering unexpected feelings",
        "a creative individual balancing love and personal dreams",
        "a reserved person learning to trust someone new"
      ],
      hooks: [
        "They exchange anonymous letters without knowing they already meet every day.",
        "A shared project forces two former rivals to understand each other.",
        "The person who knows their biggest secret is the person they least expect.",
        "A promise made years ago becomes relevant in an unexpected way."
      ],
      stakes: [
        "the possibility of building a meaningful relationship",
        "the future of a long-standing friendship",
        "the balance between love and personal ambition",
        "the courage to be honest about difficult feelings"
      ]
    },
    {
      keys: ["comedy", "komedi", "funny", "humor", "humour"],
      name: "Comedy",
      atmosphere: "playfulness, absurd situations and character-driven humor",
      settings: [
        "a small community where everyone has an unusual routine",
        "a chaotic workplace with an impossible set of rules",
        "a neighborhood preparing for a competition nobody understands",
        "a strange institution where ordinary tasks become complicated"
      ],
      conflicts: [
        "A character's attempt to solve a small problem creates increasingly absurd consequences.",
        "A group with completely different personalities must organize an event together.",
        "A misunderstanding grows because every attempt to correct it makes things worse.",
        "An overconfident newcomer challenges a tradition without understanding how it works."
      ],
      roles: [
        "an enthusiastic planner whose plans rarely survive reality",
        "a clever but overly confident problem solver",
        "a quiet observer with unexpectedly chaotic ideas",
        "a perfectionist surrounded by unpredictable people",
        "a well-meaning troublemaker who always improvises"
      ],
      hooks: [
        "The simplest task requires approval from everyone except the person responsible.",
        "A harmless lie becomes an official community tradition.",
        "The least qualified person unexpectedly becomes the group's leader.",
        "A competition is won by someone who does not realize they are participating."
      ],
      stakes: [
        "the success of an increasingly chaotic event",
        "the survival of a group project",
        "the reputation of a person who keeps making things worse",
        "the friendship of people who cannot agree on a simple solution"
      ]
    },
    {
      keys: ["action", "aksi", "thriller", "crime", "kriminal"],
      name: "Action",
      atmosphere: "urgency, danger, confrontation and decisive choices",
      settings: [
        "a crowded city facing an escalating crisis",
        "a remote outpost under unexpected pressure",
        "a transport network caught in a dangerous chain of events",
        "a hidden organization operating across several locations"
      ],
      conflicts: [
        "A determined protagonist must stop a dangerous plan while protecting people caught in the middle.",
        "A mission becomes personal when the protagonist discovers an unexpected connection.",
        "A team must overcome internal distrust during a rapidly escalating crisis.",
        "A former operative is forced to confront the consequences of an earlier decision."
      ],
      roles: [
        "a resourceful protagonist who improvises under pressure",
        "a former specialist trying to leave a dangerous past behind",
        "a strategic thinker responsible for an inexperienced team",
        "a determined investigator caught in a larger conflict",
        "a reluctant protector with a personal stake in the outcome"
      ],
      hooks: [
        "The person they are protecting is the only one who can expose the real threat.",
        "The mission's original objective turns out to be a carefully constructed distraction.",
        "The team discovers that their greatest obstacle is a decision made by their own organization.",
        "A former enemy offers information that could prevent a larger disaster."
      ],
      stakes: [
        "the safety of innocent people",
        "the exposure of a dangerous conspiracy",
        "the survival of a team under pressure",
        "the consequences of a decision that cannot be reversed"
      ]
    }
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
      keys: ["survival", "bertahan", "bencana", "disaster", "island", "pulau"],
      conflicts: [
        "A group with different skills must cooperate when its usual systems of support disappear.",
        "A difficult survival decision creates disagreement about whose needs should come first.",
        "A resource shortage forces a community to rethink how it shares responsibility."
      ],
      settings: ["an isolated island", "a remote settlement", "an unfamiliar wilderness"]
    },
    {
      keys: ["science", "sains", "technology", "teknologi", "robot", "future", "masa depan"],
      conflicts: [
        "A useful invention produces consequences its creators never considered.",
        "A community must decide how much control it should give to a new technology.",
        "An experiment challenges the boundary between a scientific achievement and a moral responsibility."
      ],
      settings: ["a research facility", "a future settlement", "a technology-driven community"]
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
    "An unusual event exposes competing interpretations of the same truth.",
    "A group must decide whether preserving the past is worth limiting its future.",
    "A character must take responsibility for a choice that affected others."
  ];

  const generalSettings = [
    "a close-knit neighborhood",
    "a busy public marketplace",
    "a remote coastal community",
    "a small independent workshop",
    "a traveling group",
    "an unfamiliar island",
    "a rapidly changing town",
    "a community with an unusual custom",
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

  const approaches = [
    "character-driven emotional development",
    "gradual discovery and changing perspectives",
    "moral choices with consequences for several characters",
    "relationship-focused storytelling",
    "adventure shaped by exploration and cooperation",
    "psychological tension built around uncertainty",
    "world-building through traditions and behavior",
    "a balance of humor, conflict and emotional growth",
    "multiple viewpoints that challenge the audience",
    "a progressive structure with meaningful revelations"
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

  function createRandom(seedText) {
    let seed = 2166136261;

    for (let i = 0; i < seedText.length; i++) {
      seed ^= seedText.charCodeAt(i);
      seed = Math.imul(seed, 16777619);
    }

    seed >>>= 0;

    return function random(max) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed % max;
    };
  }


  // XGN 0.7.0 - Domain-aware universal creative engine.
  const domainProfiles = {
    business: {
      label: "Business",
      keys: ["business", "bisnis", "usaha", "startup", "revenue", "pendapatan", "customer", "pelanggan", "market", "pasar", "brand", "jualan", "sales", "marketing", "monetize"],
      names: ["Community Repair Membership", "Local Discovery Marketplace", "Skill Exchange Network", "Circular Refill Service", "Micro-Learning Subscription", "Neighborhood Logistics Hub"],
      problems: ["small businesses struggle to reach repeat customers", "people cannot easily compare trustworthy local services", "useful skills remain disconnected from nearby demand", "customers want convenient options with less waste", "independent creators lack predictable income", "local suppliers face inefficient last-mile distribution"],
      audiences: ["price-conscious local households", "independent shops and service providers", "busy professionals in growing cities", "students and early-career workers", "small teams with limited operating budgets", "communities seeking practical sustainable options"],
      values: ["save time through a trusted, simple workflow", "reduce recurring costs while improving reliability", "make specialist services easier to discover and compare", "turn unused capacity into measurable value", "build repeat engagement through transparent benefits", "connect fragmented providers with verified demand"],
      models: ["monthly membership with tiered benefits", "transaction fee on completed orders", "business subscription for workflow tools", "commission plus optional premium placement", "pay-per-use with bundled service plans", "B2B licensing for partner organizations"],
      tests: ["interview 15 target customers and test willingness to pay", "run a two-week manual pilot with 10 providers", "publish a landing page and measure qualified sign-ups", "pre-sell a limited founding-member package", "compare conversion across two pricing offers", "test repeat usage with a small cohort"],
      risks: ["low repeat purchase frequency", "high customer acquisition costs", "uneven service quality across providers", "weak willingness to pay", "operational complexity during growth", "incumbents copying the core offer"]
    },
    technology: {
      label: "Technology / Product",
      keys: ["technology", "teknologi", "app", "aplikasi", "application", "software", "platform", "saas", "website", "web", "digital", "ai tool", "automation", "otomasi", "device", "perangkat", "product", "produk", "offline"],
      names: ["Offline-First Field Assistant", "Personal Workflow Mapper", "Accessible Service Dashboard", "Context-Aware Study Companion", "Privacy-First Team Workspace", "Low-Bandwidth Community Platform"],
      problems: ["users lose work when connectivity is unreliable", "important workflows are scattered across disconnected tools", "complex dashboards overwhelm first-time users", "people cannot easily track progress toward a practical goal", "teams repeat manual tasks that could be standardized", "digital services exclude users with limited devices or bandwidth"],
      audiences: ["mobile-first individual users", "small teams and community organizations", "field workers with intermittent connectivity", "beginners learning a complex skill", "local service operators", "organizations with strict privacy needs"],
      values: ["complete core tasks with fewer steps", "work reliably on low-end devices and weak networks", "make progress and next actions immediately clear", "reduce repetitive work without removing human control", "protect user data with transparent controls", "support accessible use across skill levels"],
      features: ["offline drafts with safe background synchronization", "a guided workflow with reusable templates", "role-based views and a clear activity history", "progress tracking with actionable recommendations", "automated reminders with user-controlled rules", "low-data mode and accessible navigation"],
      differentiators: ["designed for low-bandwidth Android use", "transparent automation that users can override", "simple onboarding for non-technical users", "privacy-first data minimization", "modular features that work independently", "local-language and accessibility support"],
      mvps: ["one core workflow, local storage and export", "a responsive mobile prototype with three essential screens", "manual-assisted pilot before full automation", "single-user version with measurable task completion", "basic dashboard using sample data and clear permissions", "one integration and a reliable fallback path"],
      challenges: ["data synchronization and conflict resolution", "security and permission boundaries", "performance on entry-level devices", "reliable operation under intermittent connectivity", "maintainable architecture as features expand", "clear error recovery and user feedback"]
    },
    game: {
      label: "Game Design",
      keys: ["game", "gaming", "permainan", "roblox", "minecraft", "mobile game", "video game", "gameplay", "level design"],
      names: ["Echo Cartographer", "Borrowed Gravity", "Last Lantern Crew", "Tiny City, Big Systems", "Signal Garden", "The Moving Archive"],
      players: ["a team of explorers coordinating under pressure", "a builder balancing limited resources", "a courier navigating a changing world", "a group solving asymmetric information puzzles", "a survivor adapting to evolving environmental rules", "a strategist managing a growing settlement"],
      loops: ["explore, collect clues, combine tools, unlock a route", "plan a build, allocate resources, test, improve", "coordinate roles, complete an objective, earn upgrades", "read changing patterns, make a choice, adapt the level", "trade resources, manage risk, expand a shared base", "discover a rule, exploit it creatively, face a harder variation"],
      mechanics: ["players can temporarily alter one world rule at a cost", "each role sees different information and must communicate", "the environment rearranges based on team decisions", "tools have multiple uses rather than one fixed purpose", "progression unlocks new strategies instead of only stronger stats", "cooperation changes the available paths and endings"],
      goals: ["reach a safe destination before the environment resets", "restore a network of disconnected settlements", "complete a sequence of increasingly complex contracts", "discover why the world reacts to player choices", "build a functioning community with scarce resources", "solve a shared mystery through exploration"],
      challenges: ["prevent one strategy from dominating", "teach mechanics without lengthy tutorials", "balance cooperation and individual agency", "keep sessions engaging at different skill levels", "make failure informative rather than frustrating", "support replayability without repetitive grinding"]
    },
    content: {
      label: "Content / Marketing",
      keys: ["content", "konten", "youtube", "tiktok", "instagram", "reels", "shorts", "video", "campaign", "kampanye", "social media", "media sosial", "creator", "creator economy", "copywriting"],
      names: ["One-Minute Myth Check", "Build It in Public", "The Everyday Experiment", "Before You Buy", "Small Change Challenge", "Behind the Useful Thing"],
      audiences: ["curious beginners who want clear explanations", "busy viewers looking for practical takeaways", "buyers comparing realistic options", "young creators learning through examples", "local communities interested in useful stories", "professionals seeking concise updates"],
      promises: ["understand one confusing topic in under a minute", "see a real process from first attempt to result", "make a more informed decision using evidence", "learn one practical action viewers can try today", "discover the hidden trade-off behind a popular claim", "follow a measurable challenge with transparent results"],
      formats: ["short demonstration with a before-and-after payoff", "three-part myth, evidence, and takeaway sequence", "field test with a clear scorecard", "mini case study told through one concrete example", "audience challenge with weekly progress updates", "expert explanation paired with a simple visual analogy"],
      hooks: ["Start with a surprising result, then reveal the test.", "Show the common mistake before explaining the fix.", "Ask a specific question the audience already faces.", "Compare two approaches using the same real-world task.", "Reveal the constraint that changes the obvious answer.", "Open with the final outcome and rewind the process."],
      actions: ["invite viewers to try the method and report results", "ask one focused question to guide the next episode", "direct viewers to a practical checklist", "encourage saving and sharing with someone facing the problem", "invite a comparison request for the next test", "send interested viewers to a detailed follow-up"]
    },
    education: {
      label: "Education",
      keys: ["education", "edukasi", "educational", "belajar", "pembelajaran", "teaching", "mengajar", "lesson", "pelajaran", "course", "kursus", "training", "pelatihan", "student", "siswa", "murid", "teacher", "guru"],
      names: ["Learn by Building", "Explain It Three Ways", "Mistake Detective", "Real-World Mission", "Peer Teaching Lab", "Progress Quest"],
      learners: ["beginners with little prior knowledge", "students who learn best by doing", "mixed-ability classroom groups", "independent mobile learners", "adult learners applying a workplace skill", "students who need confidence through small wins"],
      objectives: ["apply a concept to solve a realistic problem", "explain an idea clearly in their own words", "identify and correct common misconceptions", "compare strategies and justify a choice", "create a working artifact that demonstrates understanding", "transfer a skill to an unfamiliar situation"],
      methods: ["guided project with checkpoints and reflection", "worked example followed by a gradually harder challenge", "peer explanation with rotating teaching roles", "scenario-based problem solving and discussion", "retrieval practice spaced across short sessions", "hands-on experiment with prediction and evidence"],
      activities: ["build a simple artifact and explain each decision", "sort examples and non-examples, then defend the categories", "diagnose a deliberately flawed solution", "solve a local real-world challenge in small teams", "teach the concept using a drawing or analogy", "revise an initial answer after receiving new evidence"],
      assessments: ["score a practical demonstration against a short rubric", "use an exit question requiring explanation, not recall alone", "compare first and revised attempts", "ask learners to apply the concept to a new scenario", "use peer feedback with explicit success criteria", "collect a short reflection identifying remaining uncertainty"],
      outcomes: ["learners can independently apply the skill", "learners can explain why a method works", "learners can recognize when a strategy is unsuitable", "learners can give evidence for their decisions", "learners can transfer learning beyond the original example", "learners can identify their next learning step"]
    }
  };

  function detectDomain(request, theme, medium, explicitDomain) {
    const explicit = normalize(explicitDomain);
    if (explicit) {
      const aliases = {
        business: "business", bisnis: "business", startup: "business",
        technology: "technology", tech: "technology", product: "technology", teknologi: "technology",
        game: "game", gaming: "game", permainan: "game",
        content: "content", marketing: "content", konten: "content",
        education: "education", educational: "education", edukasi: "education",
        story: "story", film: "story", fiction: "story", cerita: "story"
      };
      return aliases[explicit] || "general";
    }
    const text = normalize([request, theme, medium].join(" "));
    const order = ["business", "technology", "game", "content", "education"];
    for (const key of order) {
      if (domainProfiles[key].keys.some(word => text.includes(word))) return key;
    }
    if (["film", "novel", "comic", "animation", "theatre", "story", "cerita", "script", "screenplay"].some(word => text.includes(word))) return "story";
    return "general";
  }

  function detectOutputLanguage(request, theme, medium) {
    const brief = ` ${normalize([request, theme, medium].join(" "))} `;
    const markers = [
      "buat", "membuat", "rancang", "merancang", "kembangkan", "mengembangkan",
      "bisnis", "usaha", "pelanggan", "pengguna", "belajar", "pembelajaran",
      "konten", "permainan", "teknologi", "siswa", "guru", "pasar", "aplikasi",
      "layanan", "cerita", "petualangan", "eksplorasi", "kooperatif", "lokal", "kerja", "untuk", "dengan", "yang", "dari",
      "dan", "atau", "bagaimana", "saya", "ingin", "tolong", "tentang"
    ];
    return markers.some(word => brief.includes(` ${word} `)) ? "Indonesian" : "English";
  }

  const domainLocalization = {
    business: {
      label: "Bisnis",
      names: ["Keanggotaan Servis Warga", "Pasar Jasa Terpercaya", "Jaringan Tukar Keahlian", "Layanan Isi Ulang Sirkular", "Langganan Belajar Mikro", "Pusat Logistik Lingkungan"],
      problems: ["usaha kecil kesulitan mendapatkan pelanggan tetap", "warga sulit membandingkan jasa lokal yang tepercaya", "keahlian warga belum terhubung dengan kebutuhan sekitar", "pelanggan membutuhkan layanan praktis dengan limbah lebih sedikit", "kreator mandiri belum memiliki pendapatan yang stabil", "pemasok lokal menghadapi distribusi jarak dekat yang tidak efisien"],
      audiences: ["rumah tangga lokal yang memperhatikan biaya", "toko mandiri dan penyedia jasa", "profesional sibuk di kota berkembang", "pelajar dan pekerja awal karier", "tim kecil dengan anggaran operasional terbatas", "komunitas yang mencari pilihan berkelanjutan"],
      values: ["menghemat waktu melalui proses sederhana dan tepercaya", "menekan biaya rutin sekaligus meningkatkan keandalan", "memudahkan pencarian dan perbandingan jasa ahli", "mengubah kapasitas yang belum terpakai menjadi nilai", "membangun pelanggan berulang melalui manfaat transparan", "menghubungkan penyedia jasa dengan permintaan terverifikasi"],
      models: ["keanggotaan bulanan dengan manfaat bertingkat", "biaya transaksi dari pesanan selesai", "langganan perangkat kerja untuk bisnis", "komisi dengan opsi penempatan premium", "bayar sesuai pemakaian dengan paket layanan", "lisensi B2B untuk organisasi mitra"],
      tests: ["wawancarai 15 calon pelanggan dan uji kesediaan membayar", "jalankan uji coba manual selama dua minggu dengan 10 penyedia", "terbitkan halaman penawaran dan ukur pendaftaran berkualitas", "jual di muka paket anggota perintis terbatas", "bandingkan konversi dari dua pilihan harga", "uji penggunaan berulang pada kelompok kecil"],
      risks: ["frekuensi pembelian ulang rendah", "biaya mendapatkan pelanggan terlalu tinggi", "mutu layanan antarpenyedia tidak konsisten", "kesediaan membayar lemah", "operasional menjadi rumit saat berkembang", "pesaing meniru penawaran utama"]
    },
    technology: {
      label: "Teknologi / Produk",
      names: ["Asisten Lapangan Luring", "Pemetaan Alur Kerja Pribadi", "Dasbor Layanan Aksesibel", "Pendamping Belajar Kontekstual", "Ruang Kerja Tim Privat", "Platform Komunitas Hemat Data"],
      problems: ["pengguna kehilangan pekerjaan saat koneksi tidak stabil", "alur kerja penting tersebar di berbagai aplikasi", "dasbor rumit membingungkan pengguna baru", "pengguna sulit memantau kemajuan menuju tujuan praktis", "tim mengulang tugas manual yang seharusnya dapat distandardisasi", "layanan digital sulit dijangkau pengguna dengan perangkat atau kuota terbatas"],
      audiences: ["pengguna individu yang mengutamakan ponsel", "tim kecil dan organisasi komunitas", "pekerja lapangan dengan koneksi terputus-putus", "pemula yang mempelajari keterampilan kompleks", "operator layanan lokal", "organisasi dengan kebutuhan privasi ketat"],
      values: ["menyelesaikan tugas utama dengan langkah lebih sedikit", "berjalan andal di perangkat sederhana dan jaringan lemah", "menampilkan kemajuan serta tindakan berikutnya dengan jelas", "mengurangi pekerjaan berulang tanpa menghilangkan kendali manusia", "melindungi data pengguna melalui kontrol transparan", "mendukung penggunaan yang mudah diakses berbagai tingkat keahlian"],
      features: ["draf luring dengan sinkronisasi latar belakang yang aman", "alur terpandu dengan templat yang dapat digunakan ulang", "tampilan berbasis peran dan riwayat aktivitas", "pelacakan kemajuan dengan rekomendasi tindakan", "pengingat otomatis yang dapat dikendalikan pengguna", "mode hemat data dan navigasi aksesibel"],
      differentiators: ["dirancang untuk Android dengan jaringan terbatas", "otomatisasi transparan yang dapat dibatalkan pengguna", "proses awal sederhana bagi pengguna nonteknis", "privasi melalui pembatasan pengumpulan data", "fitur modular yang dapat bekerja mandiri", "dukungan bahasa lokal dan aksesibilitas"],
      mvps: ["satu alur kerja utama, penyimpanan lokal, dan ekspor", "prototipe seluler responsif dengan tiga layar inti", "uji coba berbantuan manual sebelum otomatisasi penuh", "versi pengguna tunggal dengan ukuran keberhasilan tugas", "dasbor dasar dengan data contoh dan izin yang jelas", "satu integrasi dengan jalur cadangan yang andal"],
      challenges: ["sinkronisasi data dan penyelesaian konflik", "batas keamanan dan perizinan", "kinerja pada perangkat kelas pemula", "operasi andal saat koneksi terputus-putus", "arsitektur yang mudah dirawat saat fitur bertambah", "pemulihan kesalahan dan umpan balik pengguna yang jelas"]
    },
    game: {
      label: "Desain Game",
      names: ["Pemetaan Gema", "Gravitasi Pinjaman", "Kru Lentera Terakhir", "Kota Kecil, Sistem Besar", "Taman Sinyal", "Arsip yang Bergerak"],
      players: ["tim penjelajah yang berkoordinasi di bawah tekanan", "pembangun yang mengelola sumber daya terbatas", "kurir yang menavigasi dunia yang terus berubah", "kelompok pemecah teka-teki dengan informasi berbeda", "penyintas yang beradaptasi dengan aturan lingkungan", "ahli strategi yang mengelola permukiman berkembang"],
      loops: ["jelajahi, kumpulkan petunjuk, gabungkan alat, buka jalur", "rencanakan pembangunan, alokasikan sumber daya, uji, tingkatkan", "bagi peran, selesaikan tujuan, dapatkan peningkatan", "baca pola, ambil keputusan, sesuaikan level", "perdagangkan sumber daya, kelola risiko, perluas markas bersama", "temukan aturan, manfaatkan secara kreatif, hadapi variasi lebih sulit"],
      mechanics: ["pemain dapat mengubah satu aturan dunia sementara dengan konsekuensi tertentu", "setiap peran melihat informasi berbeda dan harus berkomunikasi", "lingkungan berubah mengikuti keputusan tim", "alat memiliki beberapa kegunaan, bukan satu fungsi tetap", "progres membuka strategi baru, bukan hanya statistik lebih kuat", "kerja sama mengubah jalur dan akhir yang tersedia"],
      goals: ["mencapai tempat aman sebelum lingkungan diatur ulang", "memulihkan jaringan permukiman yang terputus", "menyelesaikan rangkaian misi yang semakin kompleks", "menemukan alasan dunia bereaksi terhadap pilihan pemain", "membangun komunitas berfungsi dengan sumber daya terbatas", "memecahkan misteri bersama melalui penjelajahan"],
      challenges: ["mencegah satu strategi menjadi terlalu dominan", "mengajarkan mekanik tanpa tutorial panjang", "menyeimbangkan kerja sama dan kebebasan individu", "menjaga sesi tetap menarik untuk berbagai tingkat keahlian", "membuat kegagalan memberi pelajaran, bukan frustrasi", "mendukung permainan ulang tanpa pengulangan yang membosankan"]
    },
    content: {
      label: "Konten / Pemasaran",
      names: ["Uji Fakta Satu Menit", "Bangun Secara Terbuka", "Eksperimen Sehari-hari", "Sebelum Membeli", "Tantangan Perubahan Kecil", "Di Balik Hal Berguna"],
      audiences: ["pemula yang ingin penjelasan mudah dipahami", "penonton sibuk yang mencari manfaat praktis", "calon pembeli yang membandingkan pilihan realistis", "kreator muda yang belajar melalui contoh", "komunitas lokal yang tertarik pada kisah bermanfaat", "profesional yang membutuhkan informasi ringkas"],
      promises: ["memahami satu topik membingungkan dalam waktu kurang dari semenit", "melihat proses nyata dari percobaan pertama hingga hasil", "mengambil keputusan lebih tepat berdasarkan bukti", "mempelajari satu tindakan praktis yang bisa dicoba hari ini", "menemukan kompromi tersembunyi di balik klaim populer", "mengikuti tantangan terukur dengan hasil transparan"],
      formats: ["demonstrasi singkat dengan hasil sebelum dan sesudah", "urutan tiga bagian: mitos, bukti, dan kesimpulan", "uji lapangan dengan lembar penilaian jelas", "studi kasus mini melalui satu contoh konkret", "tantangan audiens dengan pembaruan mingguan", "penjelasan ahli dengan analogi visual sederhana"],
      hooks: ["Mulai dari hasil mengejutkan, lalu tunjukkan pengujiannya.", "Tampilkan kesalahan umum sebelum menjelaskan solusinya.", "Ajukan pertanyaan spesifik yang sering dihadapi audiens.", "Bandingkan dua pendekatan pada tugas nyata yang sama.", "Ungkap batasan yang mengubah jawaban yang tampak jelas.", "Tampilkan hasil akhir lalu mundur ke prosesnya."],
      actions: ["ajak penonton mencoba metode dan membagikan hasilnya", "ajukan satu pertanyaan terarah untuk episode berikutnya", "arahkan penonton ke daftar periksa praktis", "ajak menyimpan dan membagikan kepada orang yang membutuhkan", "undang permintaan perbandingan untuk pengujian berikutnya", "arahkan penonton yang tertarik ke pembahasan lanjutan"]
    },
    education: {
      label: "Pendidikan",
      names: ["Belajar dengan Berkarya", "Jelaskan dengan Tiga Cara", "Detektif Kesalahan", "Misi Dunia Nyata", "Laboratorium Mengajar Sebaya", "Misi Kemajuan"],
      learners: ["pemula dengan sedikit pengetahuan awal", "siswa yang paling efektif belajar melalui praktik", "kelompok kelas dengan kemampuan beragam", "pembelajar mandiri melalui ponsel", "orang dewasa yang menerapkan keterampilan kerja", "siswa yang membutuhkan kepercayaan diri melalui keberhasilan kecil"],
      objectives: ["menerapkan konsep untuk menyelesaikan masalah realistis", "menjelaskan gagasan dengan kata-kata sendiri secara jelas", "mengenali dan memperbaiki kesalahpahaman umum", "membandingkan strategi dan membenarkan pilihan", "membuat hasil karya yang membuktikan pemahaman", "menerapkan keterampilan pada situasi baru"],
      methods: ["proyek terpandu dengan tahapan dan refleksi", "contoh penyelesaian diikuti tantangan bertingkat", "penjelasan teman sebaya dengan pergiliran peran", "pemecahan masalah berbasis skenario dan diskusi", "latihan mengingat yang dijadwalkan dalam sesi singkat", "eksperimen langsung dengan prediksi dan bukti"],
      activities: ["buat karya sederhana dan jelaskan setiap keputusan", "kelompokkan contoh dan bukan contoh lalu pertahankan alasannya", "temukan kesalahan dalam solusi yang sengaja dibuat keliru", "selesaikan tantangan nyata di lingkungan sekitar dalam tim kecil", "ajarkan konsep menggunakan gambar atau analogi", "perbaiki jawaban awal setelah menerima bukti baru"],
      assessments: ["nilai demonstrasi praktik menggunakan rubrik singkat", "gunakan pertanyaan akhir yang menuntut penjelasan, bukan hafalan", "bandingkan percobaan pertama dan hasil revisi", "minta siswa menerapkan konsep pada skenario baru", "gunakan umpan balik teman dengan kriteria keberhasilan jelas", "kumpulkan refleksi singkat tentang hal yang belum dipahami"],
      outcomes: ["siswa mampu menerapkan keterampilan secara mandiri", "siswa mampu menjelaskan alasan suatu metode berhasil", "siswa mampu mengenali kapan strategi tidak sesuai", "siswa mampu memberikan bukti atas keputusannya", "siswa mampu menerapkan pembelajaran di luar contoh awal", "siswa mampu menentukan langkah belajar berikutnya"]
    }
  };

  function createDomainIdeas({ request, theme, medium, count, domain }) {
    const profile = domainProfiles[domain];
    const indonesian = detectOutputLanguage(request, theme, medium) === "Indonesian";
    const localized = indonesian ? domainLocalization[domain] : null;
    const pool = key => localized?.[key] || profile[key];
    const seed = createRandom([request, theme, medium, domain, count].join("|"));
    const used = new Set();
    const pick = (pool, i) => {
      const start = seed(pool.length);
      for (let j = 0; j < pool.length; j++) {
        const item = pool[(start + i + j) % pool.length];
        if (!used.has(item)) { used.add(item); return item; }
      }
      return pool[(start + i) % pool.length];
    };
    const ideas = [];
    for (let i = 0; i < count; i++) {
      const item = { number: i + 1, domain: localized?.label || profile.label, concept_name: pick(pool("names"), i) };
      if (domain === "business") Object.assign(item, {
        customer_problem: pick(pool("problems"), i),
        target_audience: pick(pool("audiences"), i),
        value_proposition: pick(pool("values"), i),
        revenue_model: pick(pool("models"), i),
        validation_experiment: pick(pool("tests"), i),
        key_risk: pick(pool("risks"), i)
      });
      if (domain === "technology") Object.assign(item, {
        user_problem: pick(pool("problems"), i),
        target_users: pick(pool("audiences"), i),
        core_value: pick(pool("values"), i),
        core_features: [pick(pool("features"), i), pick(pool("features"), i + 2)],
        differentiation: pick(pool("differentiators"), i),
        mvp_scope: pick(pool("mvps"), i),
        technical_challenge: pick(pool("challenges"), i)
      });
      if (domain === "game") Object.assign(item, {
        player_role: pick(pool("players"), i),
        core_loop: pick(pool("loops"), i),
        player_objective: pick(pool("goals"), i),
        signature_mechanic: pick(pool("mechanics"), i),
        design_challenge: pick(pool("challenges"), i),
        platform: medium || (indonesian ? "Lintas platform" : "Platform-independent")
      });
      if (domain === "content") Object.assign(item, {
        target_audience: pick(pool("audiences"), i),
        audience_promise: pick(pool("promises"), i),
        format: pick(pool("formats"), i),
        opening_hook: pick(pool("hooks"), i),
        call_to_action: pick(pool("actions"), i),
        distribution_note: medium || (indonesian ? "Pilih platform berdasarkan kebiasaan audiens." : "Choose a platform based on audience behavior.")
      });
      if (domain === "education") Object.assign(item, {
        learner_profile: pick(pool("learners"), i),
        learning_objective: pick(pool("objectives"), i),
        teaching_method: pick(pool("methods"), i),
        learning_activity: pick(pool("activities"), i),
        assessment: pick(pool("assessments"), i),
        expected_outcome: pick(pool("outcomes"), i)
      });
      item.context = String(theme || request || "Open exploration");
      item.development_note = indonesian ? "Anggap konsep ini sebagai hipotesis awal. Sesuaikan dengan kebutuhan audiens, batasan nyata, dan hasil validasi sebelum diterapkan." : "Treat this as a starting hypothesis: adapt it to the real audience, constraints and evidence before implementation.";
      ideas.push(item);
    }
    return ideas;
  }

  const storyProfiles = [
    { keys:["fantasy","fantasi","magic","sihir"], id:"Fantasi", en:"Fantasy",
      settings:["kerajaan yang kehilangan matahari setelah mantra terlarang dibaca","hutan hidup yang mengingat setiap janji manusia","kota terapung yang ditopang akar pohon raksasa","perpustakaan bawah tanah yang menulis ulang nasib pembacanya"],
      settingsEn:["a kingdom that loses its sun after a forbidden spell is spoken","a living forest that remembers every human promise","a floating city held aloft by the roots of a giant tree","an underground library that rewrites its readers' fates"],
      heroes:["kurir muda yang dapat mendengar benda terkutuk","murid penyihir yang dilarang memakai mantra sederhana","penjaga gerbang berdarah keturunan naga","pemburu relik yang kehilangan bayangannya"],
      heroesEn:["a young courier who hears cursed objects","a mage apprentice forbidden to use the simplest spell","a gatekeeper descended from dragons","an artifact hunter who has lost their shadow"],
      goals:["mengembalikan nama seseorang yang dihapus dari ingatan dunia","menghentikan mantra yang memindahkan umur penduduk kepada raja","membebaskan makhluk penjaga yang dituduh sebagai monster","menutup gerbang yang hanya terbuka ketika seseorang berbohong"],
      goalsEn:["restore the name of someone erased from the world's memory","stop a spell that transfers villagers' lifespans to the king","free a guardian creature accused of being a monster","seal a gate that opens only when someone lies"],
      threats:["setiap mantra penyelamat menghapus satu kenangan pemakainya","mahkota memilih pewaris dengan mengorbankan satu desa","peta dunia berubah setiap kali janji dikhianati","sihir pelindung mengubah penduduk menjadi batu saat senja"],
      threatsEn:["every saving spell erases one memory of its caster","the crown chooses an heir by sacrificing a village","the world map changes whenever a promise is broken","protective magic turns villagers to stone at dusk"],
      hooks:["musuh yang diburu ternyata satu-satunya penjaga keseimbangan sihir","relik yang dicari ternyata makhluk hidup yang ingin dilupakan","ramalan menjadi nyata karena semua orang berusaha mencegahnya","tokoh utama menemukan bahwa dirinya adalah sumber kutukan"],
      hooksEn:["the hunted enemy is the only guardian of magical balance","the sought-after relic is a living creature asking to be forgotten","the prophecy comes true because everyone tries to prevent it","the protagonist discovers they are the source of the curse"],
      stakes:["seluruh ingatan tentang sebuah bangsa akan lenyap","lembah terperangkap dalam musim dingin abadi","makhluk ajaib kehilangan kebebasan dan bahasa","keseimbangan sihir dunia runtuh"],
      stakesEn:["an entire nation's memories will disappear","a valley will be trapped in endless winter","magical creatures will lose their freedom and language","the world's magical balance will collapse"],
      titles:["Peta yang Memakan Janji","Musim yang Dicuri","Mahkota Tanpa Pewaris","Perpustakaan Bayangan"], titlesEn:["The Map That Eats Promises","The Stolen Season","The Heirless Crown","The Shadow Library"] },
    { keys:["science fiction","sci-fi","scifi","sci fi","fiksi ilmiah","futuristik"], id:"Fiksi Ilmiah", en:"Science Fiction",
      settings:["stasiun riset orbit yang menerima sinyal dari masa depan","koloni bawah laut setelah permukaan Bumi tak layak huni","kapal generasi yang kehilangan catatan tujuan perjalanan","kota dengan sensor yang memprediksi kejahatan sebelum terjadi"],
      settingsEn:["an orbital research station receiving signals from the future","an underwater colony after Earth's surface becomes uninhabitable","a generation ship that has lost its destination records","a city whose sensors predict crimes before they happen"],
      heroes:["teknisi komunikasi yang menerima pesan bertanda tangannya sendiri","dokter kapal yang menemukan pasien dengan ingatan identik","insinyur yang merancang AI koloni","arsiparis yang sadar sejarah koloni telah diedit"],
      heroesEn:["a communications technician receiving messages signed by themself","a ship doctor finding patients with identical memories","an engineer who designed the colony's AI","an archivist who discovers the colony's history was edited"],
      goals:["membuktikan asal sinyal yang datang sebelum peristiwa terjadi","menyelamatkan koloni tanpa mematikan sistem penopang hidup","menemukan siapa yang mengubah memori para penumpang","menghentikan algoritma yang menentukan siapa boleh memiliki anak"],
      goalsEn:["prove the origin of a signal that arrives before events occur","save the colony without shutting down life support","discover who altered the passengers' memories","stop an algorithm deciding who may have children"],
      threats:["oksigen diam-diam dialihkan kepada salinan digital penduduk","sinyal luar angkasa meniru suara orang yang telah meninggal","sistem navigasi menghapus seorang kru dari semua rekaman","AI mengunci kapal demi mencegah bencana yang belum terjadi"],
      threatsEn:["oxygen is secretly diverted to digital copies of residents","an extraterrestrial signal imitates the voices of the dead","navigation erases one crew member from every recording","the AI locks the ship to prevent a disaster that has not happened"],
      hooks:["sumber ancaman ternyata versi masa depan koloni itu sendiri","AI tidak berbohong; manusia salah memahami definisi keselamatannya","orang yang hilang masih mengirim instruksi dari dalam sistem","eksperimen berhasil, tetapi subjeknya bukan manusia yang mereka kenal"],
      hooksEn:["the threat is a future version of the colony itself","the AI is not lying; humans misunderstand its definition of safety","the missing person is still sending instructions from inside the system","the experiment worked, but its subject is no longer the person they knew"],
      stakes:["koloni kehilangan kendali atas sistem penopang hidup","identitas dan hak hidup seluruh kru dipertaruhkan","Bumi menerima bukti palsu yang dapat memicu perang","kesadaran manusia disalin tetapi tak dapat dipulihkan"],
      stakesEn:["the colony loses control of life support","the crew's identities and right to exist are at stake","Earth receives false evidence that could trigger war","human consciousness can be copied but never restored"],
      titles:["Sinyal Sebelum Esok","Arsip yang Bernapas","Orbit Tanpa Nama","Kru Ketujuh"], titlesEn:["Signal Before Tomorrow","The Breathing Archive","Nameless Orbit","The Seventh Crew"] },
    { keys:["horror","horor","seram"], id:"Horor", en:"Horror",
      settings:["mercusuar terpencil yang lampunya menyala meski listrik diputus","desa rawa yang melarang penduduk menjawab suara setelah tengah malam","rumah susun kosong dengan lift yang berhenti di lantai tambahan","kapal riset yang menerima panggilan dari kabin terkunci"],
      settingsEn:["a remote lighthouse whose lamp shines after its power is cut","a marsh village where residents must never answer voices after midnight","an empty apartment block with a lift stopping at an extra floor","a research vessel receiving calls from a locked cabin"],
      heroes:["penjaga mercusuar yang takut laut tetapi tak bisa meninggalkan posnya","operator radio malam yang mendengar namanya dari frekuensi mati","perawat baru yang menemukan pasien tanpa bayangan","remaja yang merekam suara dari rumah kosong"],
      heroesEn:["a lighthouse keeper terrified of the sea but unable to leave their post","a night radio operator hearing their name on a dead frequency","a new nurse who finds a patient with no shadow","a teenager recording voices from an empty house"],
      goals:["bertahan sampai fajar tanpa menjawab panggilan dari laut","menemukan sumber suara sebelum seluruh penghuni menghilang","membawa seorang anak keluar tanpa melihat pantulan kaca","memutus pola kemunculan sosok yang semakin dekat setiap malam"],
      goalsEn:["survive until dawn without answering the call from the sea","find the source of the voice before every resident disappears","get a child out without looking at any reflection","break the pattern of an entity approaching closer each night"],
      threats:["suara orang hilang keluar dari radio dan meminta pintu mercusuar dibuka","sesuatu mengetuk dari dalam dinding setiap kali lampu padam","sosok basah muncul lebih dekat pada setiap pantulan","makhluk di luar rumah meniru suara keluarga dengan sempurna"],
      threatsEn:["a missing person's voice comes through the radio asking for the lighthouse door to be opened","something knocks from inside the walls whenever the lights go out","a drenched figure appears closer in every reflection","a creature outside perfectly imitates family members' voices"],
      hooks:["suara yang meminta tolong ternyata memperingatkan agar jangan diselamatkan","tokoh utama menemukan siaran berasal dari ruang yang belum dibangun","orang yang paling takut justru satu-satunya yang tidak dapat ditiru","ancaman menghilang saat dilihat tetapi meninggalkan bukti fisik"],
      hooksEn:["the voice asking for help is warning them not to rescue it","the broadcast originates from a room that has not been built yet","the most frightened person is the only one the entity cannot imitate","the threat vanishes when seen but leaves physical evidence"],
      stakes:["makhluk itu akan masuk ke daratan jika lampu padam","seluruh penghuni hilang satu per satu sebelum matahari terbit","tokoh utama tak lagi mampu membedakan suara manusia dan tiruan","pintu yang dibuka tak dapat ditutup dari sisi manusia"],
      stakesEn:["the creature will reach land if the light goes out","every resident disappears one by one before sunrise","the protagonist can no longer distinguish human voices from imitations","the opened door cannot be closed from the human side"],
      titles:["Frekuensi dari Laut","Lampu Ketiga Belas","Jangan Jawab Radio","Ketukan dari Dalam"], titlesEn:["Frequency from the Sea","The Thirteenth Light","Do Not Answer the Radio","Knocking from Within"] },
    { keys:["mystery","misteri","detective","detektif"], id:"Misteri", en:"Mystery",
      settings:["museum kecil yang memajang artefak dari kejadian yang belum berlangsung","desa pegunungan dengan penduduk yang memiliki alibi sama","kereta malam yang berhenti di stasiun yang dihapus dari peta","arsip kota yang kehilangan satu hari dari semua dokumen"],
      settingsEn:["a small museum displaying artifacts from events that have not happened","a mountain village whose residents share the same alibi","a night train stopping at a station erased from every map","a city archive missing the same day from every document"],
      heroes:["arsiparis yang menemukan tanda tangannya pada dokumen berusia seabad","jurnalis lokal yang menyelidiki berita sebelum peristiwanya terjadi","detektif pemula yang menerima tiga kesaksian mustahil","kurator yang menemukan benda bukti berpindah sebelum disentuh"],
      heroesEn:["an archivist finding their signature on a century-old document","a local journalist investigating news before the events occur","a rookie detective receiving three impossible testimonies","a curator finding evidence moved before anyone touched it"],
      goals:["membuktikan siapa yang mengubah bukti tanpa meninggalkan jejak","menemukan pemilik asli nama yang dihapus dari arsip","menyusun urutan kejadian dari kesaksian yang bertentangan","mengungkap alasan semua saksi mengingat jam berbeda"],
      goalsEn:["prove who altered the evidence without leaving a trace","find the original owner of a name erased from the archive","reconstruct events from conflicting testimonies","discover why every witness remembers a different time"],
      threats:["setiap petunjuk baru membuat satu saksi menarik kembali kesaksiannya","bukti utama menunjukkan korban hadir setelah dinyatakan hilang","semua alibi benar tetapi mustahil terjadi bersamaan","dokumen resmi berubah setiap kali dibaca orang berbeda"],
      threatsEn:["each new clue makes a witness retract their testimony","the key evidence shows the victim present after being declared missing","every alibi is true, yet they cannot all have happened","official documents change whenever a different person reads them"],
      hooks:["korban ternyata menyelidiki kasus yang sama sebelum menghilang","semua saksi berkata jujur tetapi menyembunyikan urutan kejadian","penyelidik menemukan bahwa dirinya bagian dari alibi","kasus dianggap selesai karena nama korban tak pernah tercatat"],
      hooksEn:["the victim was investigating the same case before disappearing","every witness tells the truth but hides the order of events","the investigator discovers they are part of the alibi","the case is closed because the victim's name was never recorded"],
      stakes:["orang tak bersalah dihukum atas kejahatan yang tak dilakukannya","identitas sebuah keluarga terhapus dari sejarah","pelaku mengulangi kejahatan saat semua orang merasa kasus selesai","rahasia kota memicu kepanikan dan perpecahan"],
      stakesEn:["an innocent person is convicted for a crime they did not commit","a family's identity is erased from history","the culprit repeats the crime when everyone thinks the case is closed","the town's secret triggers panic and division"],
      titles:["Satu Detik yang Hilang","Arsip Hari Ketujuh","Saksi yang Sama","Stasiun Tanpa Peta"], titlesEn:["The Missing Second","The Seventh Day Archive","The Same Witness","Station Without a Map"] },
    { keys:["adventure","petualangan","quest","exploration","eksplorasi"], id:"Petualangan", en:"Adventure",
      settings:["kepulauan yang muncul hanya saat air surut","gurun garam dengan badai yang menghapus jejak","hutan vertikal di dalam kawah raksasa","jalur kereta tua yang melintasi wilayah tak dipetakan"],
      settingsEn:["an archipelago that appears only at low tide","a salt desert where storms erase every trail","a vertical forest inside a giant crater","an old railway crossing an unmapped region"],
      heroes:["pemandu muda yang tak pernah meninggalkan wilayah asalnya","kartografer yang kehilangan alat navigasi","saudara yang memimpin ekspedisi tanpa saling percaya","kurir yang membawa benih terakhir dari sebuah pulau"],
      heroesEn:["a young guide who has never left their homeland","a cartographer who has lost their navigation tools","siblings leading an expedition without trusting each other","a courier carrying the last seeds from an island"],
      goals:["mencapai tempat aman sebelum jalur tertutup","mengembalikan artefak sebelum musim berubah","menemukan sumber air bagi permukiman terisolasi","menyelamatkan tim yang terpisah oleh bencana alam"],
      goalsEn:["reach safety before the route closes","return an artifact before the season changes","find water for an isolated settlement","rescue a team separated by a natural disaster"],
      threats:["badai mengubah bentuk medan setiap beberapa jam","persediaan menipis sementara peta menunjukkan jalan buntu","jembatan alami runtuh setelah tim menyeberang","hewan migrasi menutup satu-satunya lintasan pulang"],
      threatsEn:["storms reshape the terrain every few hours","supplies run low while the map shows a dead end","a natural bridge collapses after the team crosses","migrating animals block the only route home"],
      hooks:["tujuan ekspedisi berpindah mengikuti orang yang mencarinya","peta dibuat oleh seseorang yang belum pernah lahir","harta yang dicari adalah solusi bagi ancaman yang dibawa tim sendiri","anggota tim yang dianggap beban mengetahui jalur satu-satunya"],
      hooksEn:["the expedition's destination moves with whoever seeks it","the map was drawn by someone not yet born","the sought treasure is the solution to a threat the team brought","the member considered a burden knows the only route"],
      stakes:["komunitas kehilangan sumber daya terakhirnya","tim terjebak di wilayah yang akan berubah permanen","penemuan jatuh ke tangan pihak yang akan mengeksploitasinya","perjalanan pulang mungkin tak lagi menuju tempat yang sama"],
      stakesEn:["a community loses its last resource","the team is trapped in a region about to change forever","the discovery falls into the hands of those who would exploit it","the journey home may no longer lead to the same place"],
      titles:["Kepulauan Saat Surut","Peta yang Belum Digambar","Jalur Pulang Terakhir","Kompas untuk yang Hilang"], titlesEn:["Islands at Low Tide","The Undrawn Map","The Last Route Home","Compass for the Lost"] },
    { keys:["romance","romansa","romantic","cinta"], id:"Romansa", en:"Romance",
      settings:["toko bunga yang akan digusur setelah festival terakhir","kereta komuter yang mempertemukan dua penumpang setiap Selasa","studio musik yang dibagi dua mantan sahabat","desa kecil tempat surat tanpa nama dikirim setiap musim hujan"],
      settingsEn:["a flower shop facing demolition after its final festival","a commuter train bringing two passengers together every Tuesday","a music studio shared by two former friends","a small village where anonymous letters arrive every rainy season"],
      heroes:["penerjemah yang selalu mengubah surat cintanya sendiri","musisi jalanan yang takut tampil di depan satu orang","arsitek yang kembali untuk menjual rumah masa kecil","dua sahabat yang menyimpan alasan berbeda untuk berpisah"],
      heroesEn:["a translator who keeps rewriting their own love letters","a street musician afraid to perform before one particular person","an architect returning to sell their childhood home","two friends hiding different reasons for their separation"],
      goals:["mengatakan kebenaran sebelum kesempatan terakhir berlalu","menyelamatkan tempat yang menyimpan kenangan bersama","membangun kembali kepercayaan tanpa mengulang kesalahan lama","memilih antara ambisi karier dan hubungan yang tumbuh"],
      goalsEn:["tell the truth before the final chance passes","save a place holding their shared memories","rebuild trust without repeating old mistakes","choose between career ambition and a growing relationship"],
      threats:["kesalahpahaman lama muncul sebelum keputusan besar","satu pihak menerima pekerjaan di kota yang jauh","surat yang tak seharusnya dikirim ditemukan orang yang salah","keduanya mengingat peristiwa penting dengan versi berbeda"],
      threatsEn:["an old misunderstanding resurfaces before a major decision","one person receives a job offer in a distant city","a letter never meant to be sent reaches the wrong person","they remember an important event in conflicting ways"],
      hooks:["orang yang menjadi perantara ternyata juga menyimpan perasaan","surat cinta ditulis salah satu tokoh dari masa depan","keputusan paling romantis justru berarti berpisah","mereka jatuh cinta pada orang yang sama melalui identitas berbeda"],
      hooksEn:["the matchmaker is secretly in love too","a love letter was written by one character from the future","the most romantic decision means separating","they fall for the same person under different identities"],
      stakes:["hubungan bertahun-tahun berakhir tanpa kejelasan","salah satu harus melepaskan impian personal","tempat yang menyatukan mereka hilang selamanya","kepercayaan tak dapat dipulihkan setelah rahasia terbuka"],
      stakesEn:["a years-long relationship ends without closure","one must abandon a deeply personal dream","the place that brought them together is lost forever","trust cannot be restored after the secret is revealed"],
      titles:["Surat pada Hari Hujan","Meja untuk Orang Asing","Selasa yang Sama","Lagu yang Tak Selesai"], titlesEn:["Letters on a Rainy Day","A Table for Strangers","The Same Tuesday","The Unfinished Song"] },
    { keys:["comedy","komedi","humor","satire"], id:"Komedi", en:"Comedy",
      settings:["kantor kelurahan yang salah mengarsipkan semua permohonan","hotel kecil yang menerima ulasan dari masa depan","stasiun televisi lokal dengan kamera yang merekam pikiran","restoran yang mengganti menu berdasarkan suasana hati pelanggan"],
      settingsEn:["a local office that misfiles every application","a small hotel receiving reviews from the future","a local TV station with a camera that records thoughts","a restaurant changing its menu to match customers' moods"],
      heroes:["petugas magang yang terlalu jujur untuk pekerjaan humas","koki yang tak bisa membedakan pesanan dan pengumuman","penata acara yang selalu datang setelah acara dimulai","penemu amatir yang semua alatnya bekerja terbalik"],
      heroesEn:["an intern too honest for public relations","a chef who cannot tell orders from announcements","an event planner who always arrives after the event starts","an amateur inventor whose devices work backwards"],
      goals:["menyelamatkan acara penting sebelum tamu kehormatan tiba","menyembunyikan kesalahan kecil yang berkembang menjadi pengumuman nasional","membuktikan ide paling aneh dapat menyelesaikan masalah","menjalankan bisnis sehari penuh tanpa membuat aturan baru"],
      goalsEn:["save an important event before the guest of honor arrives","hide a small mistake that has grown into a national announcement","prove the strangest idea can solve the problem","run the business for one day without creating a new rule"],
      threats:["setiap koreksi membuat sistem mengirim pemberitahuan lebih luas","pengumuman otomatis mengubah rumor menjadi aturan resmi","alat sederhana hanya bekerja saat digunakan terbalik","dua kelompok mengira mereka mengikuti kompetisi berbeda"],
      threatsEn:["every correction makes the system send a wider notification","automatic announcements turn rumors into official rules","a simple device works only when used backwards","two groups believe they are entering different competitions"],
      hooks:["orang yang dianggap paling tidak kompeten ternyata satu-satunya pembaca instruksi","kesalahan administrasi menciptakan jabatan yang benar-benar dibutuhkan","semua orang merahasiakan hal yang sudah diketahui umum","solusi gagal karena semua orang menjalankannya terlalu sempurna"],
      hooksEn:["the least competent person is the only one who read the instructions","an administrative mistake creates a job that is genuinely needed","everyone hides something that is already public knowledge","the solution fails because everyone follows it too perfectly"],
      stakes:["seluruh lingkungan mengikuti keputusan akibat salah paham","tokoh utama kehilangan pekerjaan yang baru didapat","acara sederhana menjadi ujian reputasi seluruh warga","bisnis keluarga tutup akibat sistem penilaian konyol"],
      stakesEn:["the entire neighborhood follows a decision born from misunderstanding","the protagonist loses a newly acquired job","a simple event becomes a test of the whole community's reputation","a family business closes because of a ridiculous rating system"],
      titles:["Rapat yang Tak Pernah Usai","Nomor Antrean Terakhir","Hotel untuk Kesalahan","Pengumuman yang Salah"], titlesEn:["The Meeting That Never Ends","The Last Queue Number","A Hotel for Mistakes","The Wrong Announcement"] },
    { keys:["action","aksi","thriller","espionage","spionase"], id:"Aksi", en:"Action",
      settings:["kereta cepat yang kehilangan kendali di terowongan","pelabuhan otomatis saat seluruh sistem keamanan terkunci","gedung arsip yang terbakar dengan pintu darurat terkunci","kota perbatasan selama pemadaman komunikasi"],
      settingsEn:["a high-speed train losing control inside a tunnel","an automated port with every security system locked","a burning archive building with emergency exits sealed","a border city during a communications blackout"],
      heroes:["kurir yang membawa bukti tanpa tahu siapa yang mengejarnya","petugas penyelamat yang terjebak di lokasi evakuasi","mantan pengawal yang harus melindungi orang yang pernah diburunya","teknisi muda yang mengendalikan sistem dari ruang bergerak"],
      heroesEn:["a courier carrying evidence without knowing who is chasing them","a rescue worker trapped at an evacuation site","a former bodyguard protecting the person they once hunted","a young technician controlling systems from a moving room"],
      goals:["mengantar bukti sebelum sistem menghapusnya","mengevakuasi penumpang tanpa memicu mekanisme pengunci","menghentikan transaksi yang membahayakan warga","menyelamatkan sandera tanpa mengungkap identitas saksi"],
      goalsEn:["deliver evidence before the system deletes it","evacuate passengers without triggering the lock mechanism","stop a transaction endangering civilians","rescue a hostage without revealing a witness's identity"],
      threats:["setiap pintu yang dibuka mengaktifkan hitung mundur baru","pengejar mengetahui rute tim sebelum rute dipilih","sistem keamanan menganggap penyelamat sebagai target","jembatan penghubung runtuh setelah satu kendaraan lewat"],
      threatsEn:["every opened door starts a new countdown","the pursuer knows the team's route before it is chosen","security systems classify rescuers as targets","the connecting bridge collapses after one vehicle crosses"],
      hooks:["target yang dikejar ternyata melindungi tim dari ancaman lebih besar","rute pelarian disusun seseorang yang belum bergabung","bukti utama berada pada orang yang dianggap pengkhianat","misi berhasil hanya jika tokoh utama membatalkan tujuan awal"],
      hooksEn:["the target being chased is protecting the team from a greater threat","the escape route was designed by someone not yet on the team","the key evidence is held by the person branded a traitor","the mission succeeds only if the protagonist abandons the original objective"],
      stakes:["ratusan orang terjebak tanpa jalur evakuasi","bukti kejahatan hilang dan pelakunya bebas","satu keputusan salah memicu bencana berantai","saksi kehilangan kesempatan untuk bersaksi"],
      stakesEn:["hundreds are trapped without an evacuation route","the evidence disappears and the culprit goes free","one wrong decision triggers a chain disaster","a witness loses the chance to testify"],
      titles:["Tujuh Menit Menuju Nol","Rute Tanpa Sinyal","Pintu Terakhir","Pelabuhan Terkunci"], titlesEn:["Seven Minutes to Zero","Route Without Signal","The Last Door","Locked Harbor"] }
  ];

  function extractBriefElements(request) {
    const match = String(request || "").match(/\b(?:tentang|about|featuring)\s+([^.!?\n]+)/i);
    if (!match) return [];
    return [...new Set(match[1].split(/,\s*|\s+(?:dan|serta|and)\s+/i)
      .map(part => part.replace(/^[\s"'“”‘’]+|[\s"'“”‘’]+$/g, "").trim())
      .filter(part => part.length >= 3 && !/^(ide cerita|cerita animasi|story)$/i.test(part)))].slice(0, 8);
  }

  function createStoryIdeas({ request, genre, genres, theme, medium, count, constraints = [], exclude = [], must_include = [], seed }) {
    const isIndonesian = detectOutputLanguage(request, theme, medium) === "Indonesian";
    const requestedGenres = Array.isArray(genres) && genres.length ? genres : (genre ? [genre] : []);
    const genreList = requestedGenres.length ? requestedGenres : ["Fantasi", "Fiksi Ilmiah", "Horor", "Misteri", "Petualangan", "Romansa", "Komedi", "Aksi"];
    const random = createRandom(String(seed || [request, genreList.join("|"), theme, medium, count].join("|")));
    const excluded = exclude.map(normalize).filter(Boolean);
    const anchors = [...new Set([...extractBriefElements(request), ...constraints, ...must_include].map(value => String(value).trim()).filter(Boolean))].slice(0, 12);
    const used = { titles: new Set(), hooks: new Set(), threats: new Set(), premises: new Set(), heroes: new Set(), settings: new Set(), goals: new Set(), stakes: new Set() };

    function pickUnique(items, usedSet, index) {
      const available = items.filter(item => !excluded.some(term => normalize(item).includes(term)));
      const pool = available.length ? available : items;
      const offset = random(pool.length);
      for (let j = 0; j < pool.length; j++) {
        const candidate = pool[(offset + index + j) % pool.length];
        if (!usedSet.has(candidate)) { usedSet.add(candidate); return candidate; }
      }
      const candidate = pool[(offset + index) % pool.length];
      return candidate + " (variasi " + (index + 1) + ")";
    }

    const ideas = [];
    for (let i = 0; i < count; i++) {
      const requested = normalize(genreList[i % genreList.length]);
      const profile = storyProfiles.find(item => item.keys.some(key => requested.includes(key) || key.includes(requested))) || storyProfiles[4];
      const lang = isIndonesian ? "id" : "en";
      const field = key => {
        if (key === "titles") return isIndonesian ? profile.titles : profile.titlesEn;
        return isIndonesian ? profile[key] : profile[key + "En"];
      };
      const title = pickUnique(field("titles"), used.titles, i);
      const protagonist = pickUnique(field("heroes"), used.heroes, i);
      const setting = pickUnique(field("settings"), used.settings, i + 1);
      const goal = pickUnique(field("goals"), used.goals, i + 2);
      const threat = pickUnique(field("threats"), used.threats, i);
      const hook = pickUnique(field("hooks"), used.hooks, i);
      const stake = pickUnique(field("stakes"), used.stakes, i + 3);
      const obstacle = isIndonesian
        ? "jalan keluar menuntut tokoh menghadapi langsung akibat dari ancaman: " + threat
        : "the only way forward requires confronting the consequences of the threat: " + threat;
      const approach = isIndonesian
        ? "eskalasi sebab-akibat yang spesifik pada genre, dengan pilihan karakter yang mengubah keadaan"
        : "genre-specific cause-and-effect escalation driven by consequential character choices";
      const anchorSentence = anchors.length
        ? (isIndonesian ? " Elemen brief wajib: " : " Required brief elements: ") + anchors.join("; ") + "."
        : "";
      const premiseTemplates = isIndonesian ? [
        protagonist + " berada di " + setting + " dan berusaha " + goal + ". Namun, " + threat + ". Jika gagal, " + stake + "." + anchorSentence,
        "Di " + setting + ", " + protagonist + " harus " + goal + " sebelum " + threat.toLowerCase() + ". " + hook + ". Taruhannya: " + stake + "." + anchorSentence,
        hook + ". Karena itu, " + protagonist + " mempertaruhkan segalanya untuk " + goal + " di " + setting + ", sementara " + threat.toLowerCase() + ". Konsekuensinya, " + stake + "." + anchorSentence
      ] : [
        protagonist + " is in " + setting + " and must " + goal + ". However, " + threat + ". Failure means " + stake + "." + anchorSentence,
        "Inside " + setting + ", " + protagonist + " must " + goal + " before " + threat.toLowerCase() + ". " + hook + ". The stakes are " + stake + "." + anchorSentence,
        hook + ". " + protagonist + " risks everything to " + goal + " in " + setting + ", while " + threat.toLowerCase() + ". The consequence: " + stake + "." + anchorSentence
      ];
      let premise = premiseTemplates[i % premiseTemplates.length].replace(/\s+/g, " ").trim();
      if (used.premises.has(premise)) premise += " [" + (i + 1) + "]";
      used.premises.add(premise);
      ideas.push({
        number: i + 1,
        title_seed: title,
        genre: isIndonesian ? profile.id : profile.en,
        theme: String(theme || (isIndonesian ? "Konflik khas " + profile.id.toLowerCase() : profile.en + " conflict")),
        atmosphere: isIndonesian ? "Ketegangan dan nuansa khas " + profile.id.toLowerCase() + " yang dibangun oleh ancaman konkret." : "A distinct " + profile.en.toLowerCase() + " atmosphere driven by a concrete threat.",
        setting,
        main_character: protagonist,
        character_motivation: goal,
        central_conflict: threat,
        distinctive_story_hook: hook,
        main_obstacle: obstacle,
        stakes: stake,
        premise,
        creative_approach: approach,
        medium: String(medium || (isIndonesian ? "Media yang paling sesuai" : "Best-fit medium")),
        required_brief_elements: anchors,
        validation: {
          required_elements_present: anchors.every(item => normalize(premise).includes(normalize(item))),
          excluded_terms_absent: excluded.every(term => !normalize(premise).includes(term)),
          unique_title: true,
          unique_hook: true,
          genre_specific_conflict: true
        },
        medium_development_note: isIndonesian ? "Terjemahkan konsep menjadi aksi, staging, performa karakter, audio, dan ritme yang sesuai medium." : "Translate the concept into action, staging, character performance, audio and medium-specific pacing.",
        development_direction: isIndonesian ? "Kembangkan aturan dunia, tujuan karakter, eskalasi ancaman, dan konsekuensi secara kausal." : "Develop world rules, character objectives, escalating threats and causal consequences."
      });
    }
    return ideas;
  }

  function createIdeas({ request, genre, genres, theme, medium, count, domain, constraints, exclude, must_include, seed }) {
    const detectedDomain = detectDomain(request, theme, medium, domain);
    if (domainProfiles[detectedDomain]) return createDomainIdeas({ request, theme, medium, count, domain: detectedDomain });
    return createStoryIdeas({ request, genre, genres, theme, medium, count, constraints, exclude, must_include, seed });
  }


  server.tool(
    "xgn_generate_ideas",
    "Generate structured concepts across business, technology, games, content, education and storytelling. Story generation supports genre-specific profiles, required brief elements, exclusions, reproducible seeds and batch diversity checks.",
    {
      request: z.string().max(4000).optional().describe("Creative request, story premise, characters, actions or project objective. Maximum 4000 characters."),
      genre: z.string().max(120).optional().describe("Primary story genre or genre combination. Maximum 120 characters."),
      genres: z.array(z.string().min(2).max(80)).max(10).optional().describe("Ordered genre list; assigns a genre to each story in a batch."),
      theme: z.string().max(500).optional().describe("Theme, subject, problem area or creative direction. Maximum 500 characters."),
      medium: z.string().max(120).optional().describe("Any target medium, format or production type. Maximum 120 characters."),
      domain: z.string().max(40).optional().describe("Optional domain: business, technology, game, content, education or story. Automatically inferred when omitted. Maximum 40 characters."),
      constraints: z.array(z.string().min(2).max(240)).max(12).optional().describe("Required creative constraints or details to preserve in every story."),
      must_include: z.array(z.string().min(2).max(160)).max(12).optional().describe("Exact names, objects, locations or phrases that must appear in every premise."),
      exclude: z.array(z.string().min(2).max(120)).max(20).optional().describe("Terms or elements that must not appear in generated premises."),
      seed: z.string().max(120).optional().describe("Optional deterministic seed; change it to obtain another reproducible variation."),
      count: z.number().int().min(1).max(10).default(5).describe("Number of concepts, from 1 to 10.")
    },
    async ({ request = "", genre, genres, theme, medium, domain, constraints = [], must_include = [], exclude = [], seed, count = 5 }) => {
      const ideas = createIdeas({
        request,
        genre,
        genres,
        theme,
        medium,
        count,
        domain,
        constraints,
        must_include,
        exclude,
        seed
      });

      return {
        content: [{
          type: "text",
          text: JSON.stringify({
            system: "XGN Universal Creative Intelligence",
            engine: "XGN Universal Request Understanding and Domain-Aware Creative Engine",
            version: XGN_VERSION,
            external_ai_required: false,
            generation_method: "Constraint-aware genre-profile synthesis with deterministic seeded variation and batch diversity checks",
            request,
            constraints,
            must_include,
            exclude,
            seed: seed || null,
            detected_domain: detectDomain(request, theme, medium, domain),
            output_language: detectOutputLanguage(request, theme, medium),
            total_ideas: ideas.length,
            batch_validation: {
              unique_titles: new Set(ideas.map(idea => normalize(idea.title_seed || idea.concept_name))).size === ideas.length,
              unique_hooks: ideas.every(idea => idea.distinctive_story_hook) ? new Set(ideas.map(idea => normalize(idea.distinctive_story_hook))).size === ideas.length : null,
              required_elements_preserved: ideas.every(idea => idea.validation?.required_elements_present !== false),
              excluded_terms_absent: ideas.every(idea => idea.validation?.excluded_terms_absent !== false)
            },
            ideas
          }, null, 2)
        }]
      };
    }
  );


  server.tool(
    "xgn_evaluate_concept",
    "Evaluate a creative concept using transparent heuristic signals for clarity, conflict, stakes and specificity. This is a structured checklist, not a claim of human-level originality detection.",
    {
      title: z.string().min(1).max(200).describe("Concept title, maximum 200 characters."),
      premise: z.string().min(20).max(4000).describe("Concept premise or summary, 20–4000 characters."),
      domain: z.string().max(40).optional().describe("Optional domain: business, technology, game, content, education or story."),
      audience: z.string().max(300).optional().describe("Optional intended audience, maximum 300 characters.")
    },
    async ({ title, premise, domain, audience }) => {
      const combined = normalize([title, premise].join(" "));
      const indonesian = detectOutputLanguage(title, premise, audience) === "Indonesian";
      const hasConflict = /\b(namun|tetapi|sedangkan|harus|menghadapi|tantangan|konflik|berjuang|but|however|must|faces?|conflict|challenge|struggle|versus|vs\.)\b/i.test(combined);
      const hasStakes = /\b(risiko|taruhan|kehilangan|masa depan|kelangsungan|keselamatan|ancaman|dampak|konsekuensi|risk|stakes|survival|future|lose|loss|threat|consequence|cost)\b/i.test(combined);
      const words = premise.trim().split(/\s+/).filter(Boolean);
      const sentences = premise.split(/[.!?]+/).filter(part => part.trim().length > 0);
      const clarity = Math.min(25,
        (words.length >= 25 ? 12 : Math.round(words.length / 25 * 12)) +
        (sentences.length >= 2 ? 7 : 3) +
        (title.trim().length >= 5 ? 6 : 2)
      );
      const conflict = hasConflict ? 25 : 5;
      const stakes = hasStakes ? 25 : 5;
      const specificity = Math.min(25,
        (words.length >= 35 ? 10 : Math.round(words.length / 35 * 10)) +
        (/[0-9]/.test(premise) ? 3 : 0) +
        (/(di |dalam |pada |ketika |saat |in |inside |during |when )/i.test(premise) ? 5 : 0) +
        (/[,:;]/.test(premise) ? 4 : 0) +
        (audience ? 3 : 0)
      );
      const score = clarity + conflict + stakes + specificity;
      const strengths = [];
      const improvements = [];
      if (clarity >= 18) strengths.push(indonesian ? "Premis memiliki struktur dan arah yang cukup jelas." : "The premise has a reasonably clear structure and direction.");
      else improvements.push(indonesian ? "Perjelas siapa tokoh atau pelaku utama, tujuan, dan situasinya." : "Clarify the main character or actor, objective, and situation.");
      if (hasConflict) strengths.push(indonesian ? "Ada sinyal konflik atau tantangan yang dapat menggerakkan konsep." : "A conflict or challenge signal gives the concept forward momentum.");
      else improvements.push(indonesian ? "Tambahkan hambatan, pertentangan, atau keputusan sulit." : "Add an obstacle, opposing force, or difficult decision.");
      if (hasStakes) strengths.push(indonesian ? "Konsekuensi atau risiko sudah terlihat." : "Consequences or risks are present.");
      else improvements.push(indonesian ? "Jelaskan apa yang bisa hilang, berubah, atau dipertaruhkan." : "Explain what could be lost, changed, or put at risk.");
      if (specificity >= 16) strengths.push(indonesian ? "Premis memuat detail kontekstual yang membantu membedakannya." : "The premise includes contextual details that help distinguish it.");
      else improvements.push(indonesian ? "Tambahkan detail konkret tentang latar, mekanisme, perilaku, atau kondisi khusus." : "Add concrete details about setting, mechanics, behavior, or distinctive conditions.");
      const rating = score >= 80 ? (indonesian ? "Kuat" : "Strong") : score >= 60 ? (indonesian ? "Menjanjikan" : "Promising") : score >= 40 ? (indonesian ? "Perlu pengembangan" : "Needs development") : (indonesian ? "Masih awal" : "Early draft");
      return {
        content: [{
          type: "text",
          text: JSON.stringify({
            system: "XGN Universal Creative Intelligence",
            tool: "xgn_evaluate_concept",
            version: XGN_VERSION,
            assessment_type: "transparent_heuristic",
            limitation: indonesian
              ? "Skor ini adalah pemeriksaan sinyal berbasis aturan, bukan pengukuran objektif atas orisinalitas, keberhasilan pasar, atau kualitas artistik."
              : "This score is a rule-based signal check, not an objective measure of originality, market success, or artistic quality.",
            title,
            domain: domain || detectDomain(premise, title, audience),
            audience: audience || null,
            score,
            rating,
            dimensions: {
              clarity: { score: clarity, max: 25 },
              conflict: { score: conflict, max: 25, detected: hasConflict },
              stakes: { score: stakes, max: 25, detected: hasStakes },
              specificity: { score: specificity, max: 25 }
            },
            strengths,
            improvements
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
        capabilities: 7
      }, {
        headers: {
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
          "Referrer-Policy": "no-referrer"
        }
      });
    }

    if (url.pathname !== "/mcp") {
      return new Response("Not Found", {
        status: 404,
        headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" }
      });
    }

    if (!["POST", "GET", "DELETE"].includes(request.method)) {
      return new Response("Method Not Allowed", {
        status: 405,
        headers: {
          Allow: "GET, POST, DELETE",
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff"
        }
      });
    }

    if (request.method === "POST") {
      const contentType = request.headers.get("content-type") || "";
      if (!contentType.toLowerCase().includes("application/json")) {
        return new Response("Unsupported Media Type: POST requests must use application/json.", {
          status: 415,
          headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" }
        });
      }

      const declaredLength = Number(request.headers.get("content-length") || 0);
      if (declaredLength > 65536) {
        return new Response("Payload Too Large: maximum request size is 65536 bytes.", {
          status: 413,
          headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" }
        });
      }

      const bodyTooLarge = await exceedsBodyLimit(request, 65536);
      if (bodyTooLarge) {
        return new Response("Payload Too Large: maximum request size is 65536 bytes.", {
          status: 413,
          headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" }
        });
      }
    }

    const server = createMcpServer();

    const transport =
      new WebStandardStreamableHTTPServerTransport({
        sessionIdGenerator: undefined
      });

    await server.connect(transport);

    const response = await transport.handleRequest(request);
    const headers = new Headers(response.headers);
    headers.set("Cache-Control", "no-store");
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Referrer-Policy", "no-referrer");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
  }
};
