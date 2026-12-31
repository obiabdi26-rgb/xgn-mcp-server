
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";

const XGN_VERSION = "0.9.0";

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

  function createIdeas({ request, genre, theme, medium, count, domain }) {
    const detectedDomain = detectDomain(request, theme, medium, domain);
    if (domainProfiles[detectedDomain]) {
      return createDomainIdeas({ request, theme, medium, count, domain: detectedDomain });
    }
    const requestText = normalize(request);
    const themeText = normalize(theme);
    const genreText = normalize(genre);
    const mediumText = normalize(medium);

    const brief = normalize([request, theme].join(" "));

    const isIndonesian = detectOutputLanguage(request, theme, medium) === "Indonesian";

    const indonesianStoryPools = {
      "conflicts": [
        "Ambisi pribadi menimbulkan ketegangan antara kebebasan individu dan tanggung jawab bersama.",
        "Kesempatan tak terduga membuat seseorang mempertanyakan keyakinan yang selama ini dipegang.",
        "Keputusan kecil membawa dampak besar bagi seluruh komunitas.",
        "Dua orang dengan cara berbeda harus bekerja menuju tujuan yang sama.",
        "Janji lama kembali menjadi penting ketika keadaan berubah.",
        "Tradisi baru menantang nilai-nilai yang telah lama dijaga masyarakat.",
        "Seseorang menyadari bahwa mencapai tujuan mungkin menuntut pengorbanan besar.",
        "Peristiwa aneh mengungkap perbedaan pandangan tentang kebenaran yang sama."
      ],
      "settings": [
        "lingkungan kecil yang saling mengenal",
        "pasar umum yang ramai",
        "permukiman pesisir terpencil",
        "bengkel mandiri yang sederhana",
        "kelompok pengembara",
        "pulau yang belum dikenal",
        "kota kecil yang berubah dengan cepat",
        "kerajaan fiktif yang menyimpan rahasia"
      ],
      "roles": [
        "pendatang baru yang belum berpengalaman tetapi pantang menyerah",
        "tokoh terpandang yang menyimpan keraguan besar",
        "pemikir praktis dengan impian ambisius",
        "orang kreatif dari luar kelompok yang mempertanyakan aturan",
        "sahabat setia yang berjuang menghadapi ambisi pribadi",
        "pemimpin yang enggan tampil di depan",
        "seseorang yang berusaha memperbaiki hubungan yang rusak",
        "pengamat pendiam yang melihat hal-hal yang luput dari orang lain"
      ],
      "motivations": [
        "mendapatkan kepercayaan orang-orang yang meragukannya",
        "melindungi sesuatu yang berarti tanpa mengendalikan orang lain",
        "membuktikan bahwa pendekatan berbeda dapat berhasil",
        "memperbaiki hubungan yang rusak akibat keputusan masa lalu",
        "menemukan tempat untuk benar-benar merasa diterima",
        "mencapai tujuan pribadi tanpa mengkhianati nilai-nilainya",
        "memahami alasan orang-orang terdekat memiliki pandangan berbeda",
        "menciptakan kesempatan bagi mereka yang sering diabaikan"
      ],
      "obstacles": [
        "sumber daya terbatas dan prioritas yang saling bertentangan",
        "kesalahpahaman yang tidak seorang pun berani membahas",
        "tradisi yang dianggap tidak boleh diubah",
        "pesaing dengan pandangan masuk akal tetapi berlawanan",
        "hilangnya kepercayaan di antara orang-orang yang saling membutuhkan",
        "dampak tak terduga dari keputusan sebelumnya",
        "perbedaan pandangan tentang keadilan dan keberhasilan",
        "tekanan untuk segera memilih tanpa informasi yang cukup"
      ],
      "approaches": [
        "perkembangan emosi yang berpusat pada karakter",
        "pengungkapan bertahap yang mengubah sudut pandang",
        "pilihan moral dengan konsekuensi bagi banyak karakter",
        "penceritaan yang berfokus pada hubungan antartokoh",
        "petualangan yang dibentuk oleh penjelajahan dan kerja sama",
        "ketegangan psikologis yang tumbuh dari ketidakpastian",
        "pembangunan dunia melalui tradisi dan perilaku",
        "perpaduan humor, konflik, dan pertumbuhan emosi"
      ],
      "hooks": [
        "Sebuah detail kecil mengubah makna seluruh kejadian.",
        "Tokoh utama menemukan bahwa solusi paling jelas justru menciptakan masalah lebih besar.",
        "Sekutu tak terduga menantang keyakinan tokoh utama.",
        "Hubungan tersembunyi mengubah arah konflik utama."
      ],
      "stakes": [
        "masa depan hubungan yang sangat berarti",
        "kelangsungan sebuah proyek bersama",
        "kepercayaan seluruh anggota masyarakat",
        "kesempatan pribadi yang telah lama dinantikan",
        "kebebasan untuk memilih masa depan berbeda",
        "kesempatan memperbaiki kesalahan masa lalu"
      ]
    };

    const random = createRandom(
      [request, genre, theme, medium, count].join("|")
    );

    function pick(list, index = 0) {
      return list[(random(list.length) + index) % list.length];
    }

    function pickUnique(list, used, index = 0) {
      const start = (random(list.length) + index) % list.length;
      for (let offset = 0; offset < list.length; offset++) {
        const candidate = list[(start + offset) % list.length];
        if (!used.has(candidate)) {
          used.add(candidate);
          return candidate;
        }
      }
      return list[start];
    }

    const used = {
      settings: new Set(),
      conflicts: new Set(),
      roles: new Set(),
      motivations: new Set(),
      obstacles: new Set(),
      approaches: new Set(),
      hooks: new Set(),
      stakes: new Set(),
      titles: new Set()
    };

    const titlePool = isIndonesian
      ? [
          "Sinyal Terakhir", "Kota Tanpa Bayangan", "Di Balik Langit Retak",
          "Jejak yang Hilang", "Rahasia Orbit", "Musim Terakhir",
          "Pintu di Ujung Waktu", "Nama yang Terhapus", "Dunia Kedua",
          "Sebelum Fajar Terakhir", "Arsip Kehidupan", "Hening di Zona Nol"
        ]
      : [
          "The Last Signal", "A City Without Shadows", "Beyond the Broken Sky",
          "The Vanishing Trace", "Secrets of the Orbit", "The Final Season",
          "The Door at the Edge of Time", "The Erased Name", "A Second World",
          "Before the Last Dawn", "The Living Archive", "Silence in Zero Zone"
        ];

    const unrestricted = !genreText ||
      ["unrestricted", "any", "all", "bebas", "apa saja"].includes(genreText);

    const matchedGenreProfiles = unrestricted
      ? []
      : genreProfiles.filter(profile =>
          profile.keys.some(key => genreText.includes(key) || requestText.includes(key))
        );

    const genreProfile = matchedGenreProfiles.length
      ? {
          name: matchedGenreProfiles.map(profile => profile.name).join(" + "),
          atmosphere: matchedGenreProfiles.map(profile => profile.atmosphere).join("; "),
          settings: [...new Set(matchedGenreProfiles.flatMap(profile => profile.settings))],
          conflicts: [...new Set(matchedGenreProfiles.flatMap(profile => profile.conflicts))],
          roles: [...new Set(matchedGenreProfiles.flatMap(profile => profile.roles))],
          hooks: [...new Set(matchedGenreProfiles.flatMap(profile => profile.hooks))],
          stakes: [...new Set(matchedGenreProfiles.flatMap(profile => profile.stakes))]
        }
      : null;

    const matchingDomains = domainPatterns.filter(domain =>
      containsAny(brief, domain.keys)
    );

    const actualTheme = String(theme || "").trim() ||
      (isIndonesian
        ? "Pilihan, perubahan dan konsekuensi"
        : "Choice, change and consequences");

    const ideas = [];
    const usedPremises = new Set();

    for (let i = 0; i < count; i++) {
      const domain = matchingDomains.length
        ? matchingDomains[i % matchingDomains.length]
        : null;

      const conflictPool = isIndonesian ? indonesianStoryPools.conflicts : (genreProfile
        ? genreProfile.conflicts
        : domain
          ? domain.conflicts
          : generalConflicts);

      const settingPool = isIndonesian ? indonesianStoryPools.settings : (genreProfile
        ? genreProfile.settings
        : domain
          ? domain.settings
          : generalSettings);

      const rolePool = isIndonesian ? indonesianStoryPools.roles : (genreProfile
        ? genreProfile.roles
        : characterRoles);

      const conflict = pickUnique(conflictPool, used.conflicts, i * 2);
      const setting = pickUnique(settingPool, used.settings, i * 3);
      const character = pickUnique(rolePool, used.roles, i * 5);
      const motivation = pickUnique(isIndonesian ? indonesianStoryPools.motivations : motivations, used.motivations, i * 7);
      const obstacle = pickUnique(isIndonesian ? indonesianStoryPools.obstacles : obstacles, used.obstacles, i * 11);
      const approach = pickUnique(isIndonesian ? indonesianStoryPools.approaches : approaches, used.approaches, i * 13);

      const selectedGenreRaw = unrestricted
        ? genreProfiles.length
          ? genreProfiles[i % genreProfiles.length].name
          : "Unrestricted"
        : genreProfile
          ? genreProfile.name
          : String(genre || "Unrestricted");
      const genreNamesID = { "Fantasy": "Fantasi", "Science Fiction": "Fiksi Ilmiah", "Horror": "Horor", "Mystery": "Misteri", "Adventure": "Petualangan", "Romance": "Romansa", "Comedy": "Komedi", "Action": "Aksi" };
      const selectedGenre = isIndonesian
        ? selectedGenreRaw.split(" + ").map(name => genreNamesID[name] || name).join(" + ")
        : selectedGenreRaw;

      const stakePool = isIndonesian ? indonesianStoryPools.stakes : (genreProfile
        ? genreProfile.stakes
        : [
            "the future of an important relationship",
            "the survival of a shared project",
            "the trust of an entire community",
            "a long-awaited personal opportunity",
            "the freedom to choose a different future",
            "the chance to correct an earlier mistake"
          ]);

      const stake = pickUnique(stakePool, used.stakes, i * 17);

      const premise = isIndonesian
        ? `${character} berusaha ${motivation} di ${setting}. Namun, ${conflict.toLowerCase()} Hambatan utamanya adalah ${obstacle}, sementara yang dipertaruhkan adalah ${stake}.`
        : `${character} seeks to ${motivation} in ${setting}. However, ${conflict.toLowerCase()} The main obstacle is ${obstacle}, while what is at stake is ${stake}.`;

      let uniquePremise = premise;
      let suffix = 2;

      while (usedPremises.has(uniquePremise)) {
        uniquePremise = `${premise} [Variation ${suffix++}]`;
      }

      usedPremises.add(uniquePremise);

      const mediumKey = Object.keys(mediumNotes).find(key =>
        mediumText.includes(key)
      );

      const atmosphere = isIndonesian ? "suasana khas yang dibentuk oleh karakter, latar, dan konflik utama" : (genreProfile
        ? genreProfile.atmosphere
        : "a distinctive atmosphere shaped by the characters, setting and central conflict");

      const hookPool = isIndonesian ? indonesianStoryPools.hooks : (genreProfile
        ? genreProfile.hooks
        : [
            "A seemingly minor detail changes the meaning of the entire situation.",
            "The protagonist discovers that the obvious solution creates a larger problem.",
            "An unexpected ally challenges the protagonist's assumptions.",
            "A hidden connection transforms the central conflict."
          ]);
      const distinctiveHook = pickUnique(hookPool, used.hooks, i * 19);
      const title = pickUnique(titlePool, used.titles, i * 23);

      ideas.push({
        number: i + 1,
        title_seed: title,
        genre: selectedGenre,
        theme: actualTheme,
        atmosphere,
        setting,
        main_character: character,
        character_motivation: motivation,
        central_conflict: conflict,
        distinctive_story_hook: distinctiveHook,
        main_obstacle: obstacle,
        stakes: stake,
        premise: uniquePremise,
        creative_approach: approach,
        medium: String(medium || (isIndonesian ? "Media yang paling sesuai" : "Any suitable medium")),
        medium_development_note: mediumKey
          ? (isIndonesian ? "Sesuaikan adegan, dialog, dan ritme cerita dengan karakteristik media yang dipilih." : mediumNotes[mediumKey])
          : (isIndonesian
            ? "Sesuaikan penyampaian cerita dengan karakteristik dan kemungkinan kreatif medium yang dipilih."
            : "Adapt the storytelling to the creative possibilities and characteristics of the selected medium."),
        development_direction: isIndonesian
          ? `Kembangkan akibat dari pilihan karakter, perubahan dunia, dan dampaknya terhadap tema: ${actualTheme}.`
          : `Explore the consequences of character choices, world changes and their connection to the theme: ${actualTheme}.`
      });
    }

    return ideas;
  }

  server.tool(
    "xgn_generate_ideas",
    "Generate structured concepts across business, technology, games, content, education and storytelling. Routes requests to domain-specific fields and supports genre-aware narrative development.",
    {
      request: z.string().max(4000).optional().describe("Creative request, story premise, characters, actions or project objective. Maximum 4000 characters."),
      genre: z.string().max(120).optional().describe("Story genre, subgenre or genre combination. Mainly applies to storytelling requests. Maximum 120 characters."),
      theme: z.string().max(500).optional().describe("Theme, subject, problem area or creative direction. Maximum 500 characters."),
      medium: z.string().max(120).optional().describe("Any target medium, format or production type. Maximum 120 characters."),
      domain: z.string().max(40).optional().describe("Optional domain: business, technology, game, content, education or story. Automatically inferred when omitted. Maximum 40 characters."),
      count: z.number().int().min(1).max(10).default(5).describe("Number of concepts, from 1 to 10.")
    },
    async ({ request = "", genre, theme, medium, domain, count = 5 }) => {
      const ideas = createIdeas({
        request,
        genre,
        theme,
        medium,
        count,
        domain
      });

      return {
        content: [{
          type: "text",
          text: JSON.stringify({
            system: "XGN Universal Creative Intelligence",
            engine: "XGN Universal Request Understanding and Domain-Aware Creative Engine",
            version: XGN_VERSION,
            external_ai_required: false,
            generation_method: "Intent-aware domain routing with domain-specific concept structures and deterministic variation",
            request,
            detected_domain: detectDomain(request, theme, medium, domain),
            output_language: detectOutputLanguage(request, theme, medium),
            total_ideas: ideas.length,
            ideas
          }, null, 2)
        }]
      };
    }
  );

  server.tool(
    "xgn_orchestrate_project",
    "Run a structured multi-role creative workflow: Research Analyst, Creative Director, Project Architect and Quality Reviewer. Produces a project brief, domain concepts, execution roadmap, validation experiments and quality review. This is a deterministic orchestration workflow, not a claim of independent external AI agents.",
    {
      request: z.string().min(8).max(4000).describe("Project objective or creative brief, 8 to 4000 characters."),
      domain: z.string().max(40).optional().describe("business, technology, game, content, education or story; inferred automatically when omitted."),
      medium: z.string().max(120).optional(),
      theme: z.string().max(500).optional(),
      count: z.number().int().min(1).max(5).default(3)
    },
    async ({ request, domain, medium, theme, count = 3 }) => {
      const detectedDomain = detectDomain(request, theme, medium, domain);
      const language = detectOutputLanguage(request, theme, medium);
      const indonesian = language === "Indonesian";
      const ideas = createIdeas({ request, domain, medium, theme, count, genre: undefined });
      const first = ideas[0] || {};
      const agents = indonesian ? [
        {
          role: "Research Analyst",
          objective: "Memetakan kebutuhan, audiens, asumsi, dan bukti yang perlu dikumpulkan.",
          deliverables: ["Hipotesis masalah", "Profil audiens awal", "Pertanyaan riset", "Eksperimen validasi"]
        },
        {
          role: "Creative Director",
          objective: "Menentukan arah kreatif dan membedakan konsep dari alternatif yang umum.",
          deliverables: ["Arah kreatif", "Konsep unggulan", "Pembeda utama", "Prinsip pengalaman"]
        },
        {
          role: "Project Architect",
          objective: "Mengubah konsep menjadi tahapan kerja yang dapat dieksekusi.",
          deliverables: ["Ruang lingkup MVP", "Tahapan implementasi", "Ketergantungan", "Kriteria penerimaan"]
        },
        {
          role: "Quality Reviewer",
          objective: "Memeriksa asumsi, risiko, konsistensi, dan kelayakan sebelum eksekusi.",
          deliverables: ["Daftar risiko", "Kesenjangan informasi", "Pemeriksaan konsistensi", "Syarat lanjut"]
        }
      ] : [
        {
          role: "Research Analyst",
          objective: "Map user needs, audiences, assumptions and evidence to collect.",
          deliverables: ["Problem hypothesis", "Initial audience profile", "Research questions", "Validation experiments"]
        },
        {
          role: "Creative Director",
          objective: "Set the creative direction and differentiate the concept from generic alternatives.",
          deliverables: ["Creative direction", "Lead concept", "Primary differentiator", "Experience principles"]
        },
        {
          role: "Project Architect",
          objective: "Translate the concept into an executable sequence of work.",
          deliverables: ["MVP scope", "Implementation phases", "Dependencies", "Acceptance criteria"]
        },
        {
          role: "Quality Reviewer",
          objective: "Review assumptions, risks, consistency and feasibility before execution.",
          deliverables: ["Risk register", "Information gaps", "Consistency review", "Go/no-go criteria"]
        }
      ];
      const roadmap = indonesian ? [
        { phase: "Discovery", objective: "Validasi masalah, pengguna, dan konteks.", exit_criteria: "Masalah dan audiens didukung bukti awal." },
        { phase: "Definition", objective: "Pilih konsep, ruang lingkup, dan ukuran keberhasilan.", exit_criteria: "Brief dan MVP disepakati berdasarkan temuan." },
        { phase: "Prototype", objective: "Bangun representasi terkecil untuk menguji asumsi utama.", exit_criteria: "Uji pengguna menghasilkan temuan yang dapat ditindaklanjuti." },
        { phase: "Build", objective: "Implementasikan prioritas yang telah divalidasi.", exit_criteria: "Kriteria penerimaan dan pemeriksaan kualitas terpenuhi." },
        { phase: "Review", objective: "Evaluasi hasil dan tentukan iterasi berikutnya.", exit_criteria: "Keputusan lanjut, ubah arah, atau hentikan didukung data." }
      ] : [
        { phase: "Discovery", objective: "Validate the problem, users and context.", exit_criteria: "Problem and audience have initial supporting evidence." },
        { phase: "Definition", objective: "Select the concept, scope and success measures.", exit_criteria: "Brief and MVP are grounded in findings." },
        { phase: "Prototype", objective: "Build the smallest representation to test key assumptions.", exit_criteria: "User tests produce actionable findings." },
        { phase: "Build", objective: "Implement validated priorities.", exit_criteria: "Acceptance criteria and quality checks are met." },
        { phase: "Review", objective: "Evaluate outcomes and choose the next iteration.", exit_criteria: "Continue, pivot or stop based on evidence." }
      ];
      const review = indonesian ? {
        strengths: ["Tujuan proyek telah diterjemahkan menjadi konsep terstruktur.", "Alur kerja memiliki tahapan dan kriteria keluar."],
        risks: ["Kebutuhan pengguna belum dibuktikan melalui riset nyata.", "Estimasi biaya, waktu, dan sumber daya belum diverifikasi."],
        missing_information: ["Profil pengguna prioritas", "Batasan anggaran dan waktu", "Ukuran keberhasilan yang terukur"],
        recommendation: "Lanjutkan ke Discovery; jangan menganggap hipotesis sebagai fakta sebelum divalidasi."
      } : {
        strengths: ["The objective has been translated into structured concepts.", "The workflow has phases and exit criteria."],
        risks: ["User needs have not yet been proven through real research.", "Cost, schedule and resource estimates remain unverified."],
        missing_information: ["Priority user profile", "Budget and schedule constraints", "Measurable success criteria"],
        recommendation: "Proceed to Discovery; do not treat hypotheses as facts until validated."
      };
      return {
        content: [{
          type: "text",
          text: JSON.stringify({
            system: "XGN Universal Creative Intelligence",
            version: XGN_VERSION,
            workflow: "XGN Multi-Role Project Orchestration",
            orchestration_mode: "deterministic-internal-role-pipeline",
            external_ai_required: false,
            output_language: language,
            detected_domain: detectedDomain,
            project_brief: { objective: request, theme: theme || null, medium: medium || null },
            agent_sequence: agents,
            concept_options: ideas,
            recommended_direction: first,
            execution_roadmap: roadmap,
            quality_review: review,
            persistence: { enabled: false, note: indonesian ? "Sesi ini tidak menyimpan memori proyek secara persisten. Simpan hasil di sistem proyek eksternal untuk melanjutkan pekerjaan." : "This stateless service does not persist project memory. Store outputs in an external project system to resume later." }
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
