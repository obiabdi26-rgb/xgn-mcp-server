
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";

const XGN_VERSION = "0.6.0";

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
          "Genre-aware creative reasoning"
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

  function createIdeas({ request, genre, theme, medium, count }) {
    const requestText = normalize(request);
    const themeText = normalize(theme);
    const genreText = normalize(genre);
    const mediumText = normalize(medium);

    const brief = normalize([request, theme].join(" "));

    const isIndonesian = containsAny(brief, [
      "persahabatan", "keluarga", "cerita", "buat",
      "sekolah", "kehidupan", "perjuangan", "cinta",
      "teman", "masyarakat", "pahlawan", "dunia",
      "petualangan", "kerajaan", "makhluk"
    ]);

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

      const conflictPool = genreProfile
        ? genreProfile.conflicts
        : domain
          ? domain.conflicts
          : generalConflicts;

      const settingPool = genreProfile
        ? genreProfile.settings
        : domain
          ? domain.settings
          : generalSettings;

      const rolePool = genreProfile
        ? genreProfile.roles
        : characterRoles;

      const conflict = pickUnique(conflictPool, used.conflicts, i * 2);
      const setting = pickUnique(settingPool, used.settings, i * 3);
      const character = pickUnique(rolePool, used.roles, i * 5);
      const motivation = pickUnique(motivations, used.motivations, i * 7);
      const obstacle = pickUnique(obstacles, used.obstacles, i * 11);
      const approach = pickUnique(approaches, used.approaches, i * 13);

      const selectedGenre = unrestricted
        ? genreProfiles.length
          ? genreProfiles[i % genreProfiles.length].name
          : "Unrestricted"
        : genreProfile
          ? genreProfile.name
          : String(genre || "Unrestricted");

      const stakePool = genreProfile
        ? genreProfile.stakes
        : [
            "the future of an important relationship",
            "the survival of a shared project",
            "the trust of an entire community",
            "a long-awaited personal opportunity",
            "the freedom to choose a different future",
            "the chance to correct an earlier mistake"
          ];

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

      const atmosphere = genreProfile
        ? genreProfile.atmosphere
        : "a distinctive atmosphere shaped by the characters, setting and central conflict";

      const hookPool = genreProfile
        ? genreProfile.hooks
        : [
            "A seemingly minor detail changes the meaning of the entire situation.",
            "The protagonist discovers that the obvious solution creates a larger problem.",
            "An unexpected ally challenges the protagonist's assumptions.",
            "A hidden connection transforms the central conflict."
          ];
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
        medium: String(medium || "Any suitable medium"),
        medium_development_note: mediumKey
          ? mediumNotes[mediumKey]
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
    "Generate structured creative concepts using XGN's independent internal engine. Understands creative requests and applies genre-specific worlds, conflicts, characters, atmosphere and story hooks. Supports universal genres, themes, media and story development.",
    {
      request: z.string().optional().describe("Creative request, story premise, characters, actions or project objective."),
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
            engine: "XGN Request Understanding and Genre-Aware Creative Engine",
            version: XGN_VERSION,
            external_ai_required: false,
            generation_method: "Request-aware blended-genre construction with deterministic structural diversity",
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
