/* prakhar+ content: roles, collections, titles, trailer script and cover art */
window.PPD = (() => {
"use strict";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- constants ---------- */
const YT = { en: "yz7DbArQN8s", hi: "bD5YyzpsUFE" };
const thumb = (id, q) => `https://i.ytimg.com/vi/${id}/${q || "hqdefault"}.jpg`;
const MAIL = "mailto:prakharmurary@gmail.com?subject=" + encodeURIComponent("Saw your portfolio");
const REEL = "https://claude.ai/artifact/4ovhC1W8mNydMbX5dqp9yt";

const I = {
  play: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  check: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  share: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5M5 12v8h14v-8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  ext: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5h18v13H3z" fill="none" stroke="currentColor" stroke-width="2"/><path d="m3.5 6 8.5 7 8.5-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  back: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5m6-7-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  l: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  r: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  laurel: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 20c-3-2-5-5.5-5-9.5M16 20c3-2 5-5.5 5-9.5M5 7.5c.5 1.5 2 2.5 3.5 2.5M3.5 12c1 1 2.5 1.5 4 1.2M5.5 16c1 .6 2.5.7 3.7.2M19 7.5c-.5 1.5-2 2.5-3.5 2.5M20.5 12c-1 1-2.5 1.5-4 1.2M18.5 16c-1 .6-2.5.7-3.7.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="m12 6 1.3 2.7 3 .4-2.2 2 .6 2.9L12 12.6 9.3 14l.6-2.9-2.2-2 3-.4z" fill="currentColor"/></svg>`,
  roles: {
    ip: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5 4 5.5v6c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10v-6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 8.3v7.4l5.8-3.7z" fill="currentColor"/></svg>`,
    strategy: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="11" cy="13" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="11" cy="13" r="1.5" fill="currentColor"/><path d="m12.5 11.5 8-8M16.5 3.5h4v4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    partnerships: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="12" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="15" cy="12" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 6.8A6 6 0 0 1 12 17.2 6 6 0 0 1 12 6.8z" fill="currentColor"/></svg>`,
    all: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>`
  }
};

/* ---------- roles: the layers ---------- */
const ROLES = {
  ip: {
    name: "IP & Content", desc: "Rights, development and packaging", accent: "#a98bff",
    head: "IP and content: protect it, package it, place it.",
    sub: "How I think about owning stories, and the proof that I have done it with my own.",
    practice: [
      ["Originate", "Find or make stories worth owning: originals, books, formats and creators."],
      ["Protect", "Clean chain of title, registrations, talent and music releases before money moves."],
      ["Package", "Logline, comps, deck, budget band and attachments. Make the yes easy."],
      ["Place", "Windows, territories, languages and formats. License, co-produce or keep."],
      ["Extend", "Sequels, spin-offs, adaptations and brand tie-ins. Make one story earn twice."]
    ],
    rules: [
      { h: "No rights, no pitch.", p: "Clear the chain of title before the first meeting, not after the first offer.", proof: ["pralavya", "ghpdh"] },
      { h: "Every story ships in more than one version.", p: "Language versions and cutdowns widen the market at a low marginal cost.", proof: ["pralavya"] },
      { h: "Comps before adjectives.", p: "A buyer repeats a comparison upstairs. Nobody repeats a superlative.", proof: ["ghpdh", "ann"] },
      { h: "Festivals are marketing. Distribution is business.", p: "Laurels build the package. Then the package has to meet buyers, on terms you understand.", proof: ["pralavya", "wga"] }
    ],
    fit: [
      ["Story judgment", "Screenwriting at Whistling Woods, ranked 3rd. 13 awards and nominations for my short film. Nominated for Best Writer at the ANN Awards Animation Creator's Pitch.", "No slate-level greenlight calls yet."],
      ["Rights and deal literacy", "I hold every right to Pralavya's Sacrifice, music included. My feature is registered with the Screenwriters Association. I am weighing distributor terms right now.", "No signed licensing deal yet. My first distribution talks are in progress."],
      ["Packaging and pitching", "A feature pitched with a one-line comp, synopsis and full screenplay. A short pitched to distributors with screeners, press kit and cue sheet ready.", "I have pitched my own IP, not a catalogue."]
    ],
    days: [
      ["Days 1 to 30", "Audit the library: every title tagged by rights status, windows, languages and formats still unused."],
      ["Days 31 to 60", "Build a re-life list: titles that could earn again through dubs, cutdowns, sequels or licensing."],
      ["Days 61 to 90", "Pitch three extension plays, each with a P&L, a partner shortlist and a kill metric."]
    ],
    rank: ["pralavya", "ghpdh", "ann", "wga", "neverbored", "crest", "studios", "control", "swa", "launch"],
    rows: ["hiring", "originals", "partners", "strategy", "build"],
    hero: "ghpdh"
  },
  strategy: {
    name: "Strategy", desc: "Markets, slates and unit economics", accent: "#3de0c0",
    head: "Strategy: test instinct against numbers.",
    sub: "How I break down markets and decisions, with the analyses to back it.",
    practice: [
      ["Where to play", "Genres, audiences, languages and price tiers worth owning."],
      ["How to win", "Slate mix, release cadence, franchises against one-offs."],
      ["Unit economics", "Cost per hour of content against acquisition, engagement and churn."],
      ["Competitive watch", "What rivals commission, license, price and cancel."],
      ["Decide in writing", "A memo with options, numbers and one recommendation."]
    ],
    rules: [
      { h: "Volume is not value.", p: "The most crowded category is rarely where the money is. Slates fall into the same trap.", proof: ["trustmrr"] },
      { h: "Source it or cut it.", p: "Evidence strength gets its own column. Claims we cannot source get cut, not hedged.", proof: ["urban"] },
      { h: "Pause beats patch.", p: "When a system breaks, stop it, find the root cause, then fix it.", proof: ["control"] },
      { h: "Find what each side is really fighting for.", p: "In 2023 the writers fought for credit and pay, not for an AI ban. Read the fight before you pick a side.", proof: ["wga"] }
    ],
    fit: [
      ["Market and financial analysis", "A filings-only sector map of Urban Company. A 1,000-startup dataset turned into a strategy deck and dashboard. A scan of 8,782 startup listings.", "No P&L ownership yet."],
      ["Structured problem solving", "56 of 60 in a 90-day AI rollout simulation. I run my own work on SOPs, frameworks and checklists.", "No company-scale KPI dashboards yet."],
      ["Industry depth", "I have made, registered and pitched a film, and broken down the 148-day writers' strike and its AI clause.", "Limited access to platform-side viewing data so far."]
    ],
    days: [
      ["Days 1 to 30", "Map the library to cost, viewing and retention data, and flag where the data is weak."],
      ["Days 31 to 60", "Find three genre or language pockets where demand outruns supply."],
      ["Days 61 to 90", "Write a slate memo with scenarios, risks and the one metric that would change my mind."]
    ],
    rank: ["wga", "urban", "trustmrr", "control", "crest", "neverbored", "cmo", "pralavya", "makeflow", "studios"],
    rows: ["hiring", "originals", "build", "partners"],
    hero: "wga"
  },
  partnerships: {
    name: "Partnerships", desc: "Studios, creators and distributors", accent: "#ffb36b",
    head: "Partnerships: give both sides a reason to come back.",
    sub: "How I find, structure and keep partners, and where I have done it.",
    practice: [
      ["Source", "Studios, creators, brands, telcos and distributors, mapped by value."],
      ["Qualify", "Audience overlap, rights available, strategic fit and the real decision maker."],
      ["Structure", "License fee, minimum guarantee, revenue share, co-production or integration."],
      ["Close", "Term sheet, legal, launch plan and a named owner on each side."],
      ["Grow", "Reviews, renewals and expansions. The second deal is the real one."]
    ],
    rules: [
      { h: "Make the room worth attending.", p: "Both sides should leave with something they could not get alone.", proof: ["swa", "studios"] },
      { h: "Research before reach-out.", p: "Search for behaviour, not one job title, and stay inside each platform's rules.", proof: ["cmo", "crest"] },
      { h: "Know the term sheet before the pitch.", p: "Rights, term, territory and exclusivity decide the deal. Know your walk-away first.", proof: ["pralavya"] },
      { h: "Community is a channel.", p: "Momentum compounds when people bring people.", proof: ["comedy", "jackfruit"] }
    ],
    fit: [
      ["Pipeline building", "Lead enrichment for 100 marketing leaders. 11 gift-guide and gaming portals pitched for Crest Studio. Distributor outreach for my own film.", "No enterprise-scale deal closed yet."],
      ["Stakeholder management", "Coordinated 30 screenwriters and 50 production houses at a Pitch Fest. 40+ campaigns across Murary Studios and Jackfruit Digital.", "I have not owned a partner P&L."],
      ["Creative credibility", "A filmmaker who talks to creators as one of them, and to buyers with the numbers ready.", "My platform-side network is still being built at Masters' Union."]
    ],
    days: [
      ["Days 1 to 30", "Map every partner by value, health and renewal date."],
      ["Days 31 to 60", "Run two partnership pilots, such as a creator collective or a regional studio, each with a clear success metric."],
      ["Days 61 to 90", "Ship a renewal and expansion playbook, plus a scorecard each partner sees too."]
    ],
    rank: ["swa", "pralavya", "studios", "jackfruit", "crest", "cmo", "comedy", "ghpdh", "wga", "neverbored"],
    rows: ["hiring", "originals", "strategy", "build"],
    hero: "swa"
  },
  all: {
    name: "Just browsing", desc: "Every title, every layer", accent: "#7fb6ff",
    head: "Three roles, one story.",
    sub: "Pick a lens to get the briefing for that role, or just press play.",
    rank: ["pralavya", "ghpdh", "wga", "swa", "neverbored", "urban", "crest", "trustmrr", "studios", "control"],
    rows: ["hiring", "originals", "strategy", "partners", "build"],
    hero: "series"
  }
};
const ROLE_KEYS = ["ip", "strategy", "partnerships", "all"];

/* ---------- collections: the brand tiles ---------- */
const COLLS = {
  originals: { name: "Originals", sub: "Films and stories", vbg: "radial-gradient(ellipse at 30% 20%,#2a4bb0 0%,#0d1640 55%,#070a1f 100%)", glow: "rgba(127,182,255,.95)", blurb: "Films, series and stories I wrote, directed or developed." },
  iplab: { name: "IP Lab", sub: "Rights and development", vbg: "radial-gradient(ellipse at 30% 20%,#6a45d6 0%,#2b1658 55%,#0f0820 100%)", glow: "rgba(190,165,255,.95)", blurb: "Work that shows how I originate, protect, package and place stories.", role: "ip" },
  strategy: { name: "Strategy Room", sub: "Markets and decisions", vbg: "radial-gradient(ellipse at 30% 20%,#1b8f82 0%,#0d3b3a 55%,#04110f 100%)", glow: "rgba(110,240,215,.95)", blurb: "Analyses and cases where I tested instinct against numbers.", role: "strategy" },
  partners: { name: "Partner Desk", sub: "Deals and communities", vbg: "radial-gradient(ellipse at 30% 20%,#c4652a 0%,#6a2a0e 55%,#1c0a04 100%)", glow: "rgba(255,196,140,.95)", blurb: "Rooms I have filled, clients I have served and partners I have pitched.", role: "partnerships" },
  build: { name: "Build Shop", sub: "AI and tools", vbg: "radial-gradient(ellipse at 30% 20%,#1f73c4 0%,#0b3c6b 55%,#04101c 100%)", glow: "rgba(130,210,255,.95)", blurb: "Products and tools I shipped, mostly with AI in the loop." }
};

/* ---------- the titles ---------- */
const T = [
  { id: "pralavya", title: "Pralavya's Sacrifice", font: "cinzel", kind: "Original short film", meta: ["Short film", "9m 40s", "Drama", "Chess", "Hindi and English"], motif: "chess", pal: 1,
    play: { en: YT.en, hi: YT.hi }, badge: ["Award winner", "gold"],
    card: "art/pralavya-card.avif", full: "stills/pralavya-01.avif", tall: "art/pralavya-p.avif", phone: "art/pralavya-m.avif", poster: "art/pralavya-poster.avif",
    stills: [1, 2, 3, 4, 5].map(n => `stills/pralavya-0${n}.avif`), stillsNote: "Five frames from the 4K master, and the final poster.",
    hook: "A grandmaster asks a prodigy to lose the final.",
    laurels: ["Best Narrative Director, Goa Short Film Festival", "Special Festival Mention, 16th Dada Saheb Phalke Film Festival", "13 awards and nominations"],
    logline: "A self-taught chess prodigy reaches the final against his idol, a legendary grandmaster, who privately asks him to lose. Drona and Eklavya, on a chessboard.",
    desc: "Pralavya never had a teacher, or even a chess set of his own. He learned by watching the great Vishwa Acharya. After knocking Vishwa's star pupil out of the tournament, he is invited to Vishwa's hotel suite the night before the final. An autograph becomes a private game, an accusation of stolen tactics, and one devastating request: do not cause the fall of your idol.",
    facts: {
      problem: "The hardest thing to dramatise in chess is the inside of a decision. The whole third act is two people sitting still, and the audience has to feel a move land without knowing the game.",
      did: "Wrote and registered the screenplay, directed the film, and finished it in Hindi and in English.",
      trade: "The ending turns on a chess move most viewers will not recognise. I staged its meaning in the acting instead of explaining the rule, so the gesture reads as respect even if the chess does not.",
      result: "Best Narrative Director at the Goa Short Film Festival, a Special Festival Mention at the 16th Dada Saheb Phalke Film Festival, and 13 awards and nominations in all. The festival run is complete and the film is now with distributors."
    },
    credit: "Written and directed by Prakhar Murary. Produced by Pranay Kumar and Prakhar Murary. A Murary Studios film.",
    details: ["Runtime: 9 minutes 40 seconds", "Versions: Hindi, and English", "English subtitles available", "Master: 4K", "Stills: five frames from the 4K master, under Extras", "Rights: all held by the filmmaker, music included", "Official Selections include the 14th Mumbai Shorts International Film Festival, the Egyptian American Film Festival and the 4th West Bengal Short Film Festival"],
    angle: {
      ip: "A full IP lifecycle at small scale: a registered screenplay, every right held including music, two language versions, a festival run, and now distribution.",
      strategy: "Two language versions from one shoot is the cheapest way to widen a film's market. The festival run built the package before any buyer saw it.",
      partnerships: "I am pitching it to short-film distributors now, and weighing exclusivity terms against the screeners already on YouTube."
    },
    coll: ["originals", "iplab", "partners"], tags: "chess film short drama festival award hindi english eklavya drona director" },

  { id: "ghpdh", title: "Gandaa Hai Par Dhandha Hai", font: "bebas", kind: "Feature in development", meta: ["Feature film", "Crime drama", "Hinglish"], motif: "case", pal: 0,
    badge: ["In development", "dark"],
    hook: "A B-school topper goes to a crime boss for a venture fund.",
    logline: "Fukrey sent four broke boys to a gangster for money. Gandaa Hai Par Dhandha Hai sends a B-school topper to a crime boss for a venture fund.",
    desc: "An original Hinglish crime drama, written by Prakhar Murary, who will direct. Registered with the Screenwriters Association and now being pitched to studios and production houses.",
    facts: {
      did: "Wrote the screenplay, registered it, then packaged it as a synopsis, the full script and a one-line comp a buyer can repeat.",
      result: "Now being pitched to studios and production houses."
    },
    credit: "Written by Prakhar Murary, to be directed by Prakhar Murary.",
    details: ["Status: screenplay complete, registered with the Screenwriters Association", "Package: synopsis, full screenplay, comp line"],
    angle: {
      ip: "Original feature IP, registered before the first pitch and packaged with a comp a buyer can repeat in one breath.",
      strategy: "Positioned against an audience that already exists. That is how platforms read comps: as de-risking, not decoration.",
      partnerships: "Sent with the synopsis and the full screenplay ready, so a first meeting can be about fit, not homework."
    },
    coll: ["originals", "iplab"], tags: "feature crime drama hinglish screenplay development venture fund fukrey mba" },

  { id: "btd", title: "Behind The Draft", font: "fraunces", kind: "Video series · Hinglish", meta: ["Video series", "Film history", "Hinglish"], motif: "page", pal: 1,
    badge: ["Now on YouTube", ""],
    links: [{ l: "Watch on YouTube", h: "https://www.youtube.com/@BehindtheDraft" }],
    hook: "How the classics got written, one draft at a time.",
    logline: "A Hinglish video series on the story behind the script of classic Hindi films.",
    desc: "Each episode takes one classic Hindi film and follows a single thread from how it was written.",
    facts: {
      problem: "Film history videos usually retell the plot. The story of how the script came to be is the part most viewers have not heard.",
      did: "Researching and writing each episode, with a reference pack for each film and the sources checked in the script.",
      trade: "One thread per film, not the whole history. It keeps each episode short enough to finish and specific enough to share.",
      result: "Nine Shorts are live on YouTube, from Sholay and Mother India to Mr India."
    },
    eps: [["Episodes: nine Shorts, all live", [
      { t: "Sholay", w: "YouTube Short", p: "How a four-line idea became Sholay.", m: "film" },
      { t: "Mother India", w: "YouTube Short", p: "The title was a reply to a 1927 book.", m: "page" },
      { t: "Mr India", w: "YouTube Short", p: "How the script came to be.", m: "film" },
      { t: "Andaz Apna Apna", w: "YouTube Short", p: "How the script came to be.", m: "frames" },
      { t: "DDLJ", w: "YouTube Short", p: "How the script came to be.", m: "frames" },
      { t: "Lagaan", w: "YouTube Short", p: "How the script came to be.", m: "venn" },
      { t: "Mughal-e-Azam", w: "YouTube Short", p: "How the script came to be.", m: "film" },
      { t: "Pather Panchali", w: "YouTube Short", p: "How the script came to be.", m: "page" },
      { t: "Episode 1: Day Zero", w: "YouTube Short", p: "The first episode of the series.", m: "clap" }
    ]]],
    credit: "Written by Prakhar Murary.",
    details: ["Format: YouTube Shorts in Hinglish", "Film clips are kept short, as commentary, with a credit to the rights holder"],
    angle: {
      ip: "A study of development in public: how an idea becomes a script that gets made. That is the judgement I would bring to any slate.",
      strategy: "A repeatable format: one classic, one surprising thread, one fact check. It grows into a library, not a one-off.",
      partnerships: "Made for platforms and rights holders with classic catalogues to bring back to new audiences."
    },
    coll: ["originals", "iplab"], tags: "behind the draft video series hinglish film history sholay mother india lagaan ddlj screenplay writing" },

  { id: "ann", title: "ANN Awards: Creator's Pitch", font: "fraunces", kind: "Animation pitch", meta: ["Animation", "Original concept", "Pitch"], motif: "page", pal: 3,
    badge: ["Nominee", "gold"],
    logline: "An original animation concept pitched at the ANN Awards Animation Creator's Pitch. Nominated for Best Writer.",
    facts: { did: "Developed and pitched an original animation concept.", result: "Nominated for Best Writer at the ANN Awards Animation Creator's Pitch." },
    angle: {
      ip: "Original animation IP, built to be pitched, and recognised for the writing.",
      partnerships: "A pitch is a partnership proposal: what you bring, what you need and why now."
    },
    coll: ["originals", "iplab"], tags: "animation pitch ann awards writer nominee" },

  { id: "launch", title: "Launch Film", font: "grotesk", kind: "Short-form video, AI-made", meta: ["45 seconds", "Product film", "AI pipeline"], motif: "film", pal: 4,
    ext: { h: REEL, l: "Watch on my film reel" },
    logline: "A 45-second product film: briefed, scripted, storyboarded, generated and scored.",
    facts: {
      problem: "A product that cannot be shown in 45 seconds does not get shared. The constraint is a trailer's: set up the problem, escalate, land the ask.",
      did: "Wrote the brief before the script and the storyboard before the render, then generated and scored the film.",
      trade: "Slower than generating shots and cutting to fit, but the film says what the brief set out to say.",
      result: "An eleven-line script and a finished film on a problem-solution arc, with an earlier cut kept for comparison."
    },
    angle: {
      ip: "Brief before script, storyboard before render: the discipline I would want on marketing for any title.",
      strategy: "AI changes the cost of a trailer, not the need for a brief.",
      partnerships: "Launch films and trailers are what partners actually share. I can make them in-house."
    },
    coll: ["originals", "build"], tags: "video ai trailer launch film promo" },

  { id: "trailer", title: "Prakhar, in two minutes", font: "ui", kind: "Trailer · Video CV", meta: ["About 2 minutes", "Captions", "Shooting script included"], motif: "play", pal: 3, special: "trailer",
    hook: "Who I am, what I have made, and where I want to work next.",
    logline: "The two-minute pitch, timed at 2.5 words a second. It plays here as captions, and the full shooting script is one click away.",
    coll: ["originals"], tags: "video cv pitch trailer about me intro script" },

  { id: "series", title: "Prakhar: The Series", font: "fraunces", kind: "Original series", meta: ["2 seasons", "10 episodes", "Biography"], motif: "clap", pal: 5,
    badge: ["New season", ""],
    hook: "Season 1, the craft. Season 2, the business.",
    logline: "A screenwriter learns the craft, then learns the business. Season 2 is still being written.",
    eps: [
      ["Season 1: The Craft", [
        { t: "Frames", w: "2020 to 2023 · Frameboxx (YCMOU)", p: "B.Sc in Media Graphics and Animation, CGPA 8.02. Animation, VFX and the full pipeline from storyboard to final frame.", m: "frames" },
        { t: "The Agency", w: "Feb 2022 to Apr 2023 · Jackfruit Digital", p: "Advertising and brand marketing intern. 20+ marketing deliverables, influencer campaigns and campaign calendars.", m: "burst", to: "jackfruit" },
        { t: "The Writers' Room", w: "2023 to 2024 · Whistling Woods International", p: "Advanced Diploma in Screenwriting, with TISS. Ranked 3rd.", m: "page" },
        { t: "Pitch Fest", w: "2023 · Screenwriters Association", p: "Coordinated 30 screenwriters and 50 production houses at Pitch Fest, plus an awards ceremony for 200+ attendees.", m: "venn", to: "swa" },
        { t: "The Final", w: "Pralavya's Sacrifice", p: "Wrote, directed and co-produced a short that won Best Narrative Director at the Goa Short Film Festival.", m: "chess", to: "pralavya" }
      ]],
      ["Season 2: The Business", [
        { t: "Studio", w: "Jul 2024 to Jun 2026 · Murary Studios", p: "Founder, brand strategy and creative consultant. 20+ advertising campaigns, 5+ entertainment clients and 30+ ad films scripted.", m: "clap", to: "studios" },
        { t: "Revenue", w: "A dropshipping venture", p: "Ran an online store and learned how it feels when revenue depends on you.", m: "bars" },
        { t: "Masters' Union", w: "Cohort 2026 · Gurugram", p: "PGP in Technology and Business Management, on a merit scholarship. Founder's Office and General Management track, with Marketing.", m: "layers" },
        { t: "Shipping with AI", w: "Independent builds", p: "Boardmation, Crest Studio, two open-source Claude Skills, a live Make workflow and a prospecting engine.", m: "frames", to: "neverbored" },
        { t: "Next Episode", w: "Casting now", p: "Your team, in IP, strategy or partnerships.", m: "play", cta: 1 }
      ]]
    ],
    details: ["Tools: Adobe Creative Suite, Blender, Unreal Engine, Storyboard Pro, Python, Make, Claude, ChatGPT"],
    coll: ["originals"], tags: "education career whistling woods frameboxx masters union mba biography seasons" },

  { id: "neverbored", title: "Boardmation", font: "grotesk", kind: "Live app · AI for creators", meta: ["Web app", "AI", "Pre-production"], motif: "frames", pal: 1,
    hook: "Paste a scene. Get three ways to shoot it.",
    logline: "Paste a scene, get three coverage styles side by side, build a board, export a shot list.",
    facts: {
      problem: "Breaking a scene into shots is slow, and most filmmakers lock in the first idea in their head. We studied 49 storyboard and production tools, and every one gave a single answer to how a scene should be shot.",
      did: "An AI pre-production tool with Classic, Minimalist and Dynamic coverage per scene, built on a real film vocabulary: 15 shot types, 9 angles, 7 lenses and 11 camera moves. Mix shots into one board, sketch on frames, export a PDF shot list.",
      trade: "The API proxy also takes a local-model backend, so an unreleased script can be broken down on your own machine. For creators, keeping the story private beat convenience.",
      result: "A live storyboard workspace, plus a validation doc that scored the problem on 8 checks and honestly marked willingness to pay as not checked."
    },
    links: [{ l: "Open the live app", h: "https://www.boardmation.com" }],
    angle: {
      ip: "Built to protect unreleased scripts: with a local model, a story never has to leave your machine.",
      strategy: "Studied 49 competing tools before building, and marked willingness to pay as not checked instead of guessing.",
      partnerships: "Creators are the users. I have sat in their chair, which makes them easier to partner with."
    },
    coll: ["build", "iplab"], tags: "boardmation ai storyboard tool app shot list filmmaker product founder" },

  { id: "crest", title: "Crest Studio", font: "grotesk", kind: "Live product · Growth", meta: ["Web product", "$9 checkout", "Zero ad spend"], motif: "crest", pal: 0,
    logline: "A coat of arms maker with a $9 checkout, a page per customer segment and a tracked funnel.",
    facts: {
      problem: "People want a crest that means something, fast, without hiring a designer. The options were a print of the arms most commonly associated with a surname, or a custom designer quoting $310 and 14 days.",
      did: "Free design in the browser with 50 heraldic emblems, then one payment for print-ready files. Landing pages for five segments: families, gift buyers, couples, worldbuilders and clubs. Pitched 7 gift guides and 4 gaming portals.",
      trade: "Zero ad spend, and no proof points claimed until they exist. Slower to start, but every number is real, and every post carries UTM tags so each sale names the post that brought it.",
      result: "Live at usurp.games, with checkout through Dodo Payments, 14-day refunds and funnel events from landing page to checkout. 108 users in the first 30 days, with zero ad spend."
    },
    links: [{ l: "Visit usurp.games", h: "https://usurp.games" }, { l: "Code on GitHub", h: "https://github.com/muraryprakhar-commits/usurp-realm" }],
    angle: {
      ip: "A product built on owned design assets: 50 heraldic emblems and a $9 path from free preview to purchase.",
      strategy: "A page per segment, UTM tags on every post, one number that matters, and zero ad spend until something works.",
      partnerships: "Pitched 7 gift guides and 4 gaming portals for distribution instead of buying reach."
    },
    coll: ["build", "partners", "iplab"], tags: "coat of arms heraldry product growth checkout ecommerce usurp" },

  { id: "swa", title: "Pitch Fest", font: "bebas", kind: "Industry event · Screenwriters Association", meta: ["2023", "Live event", "30 writers, 50 houses"], motif: "venn", pal: 4,
    hook: "30 screenwriters. 50 production houses. One room.",
    logline: "30 screenwriters. 50 production houses. One room.",
    facts: { did: "Coordinated 30 screenwriters and 50 production houses at the Screenwriters Association Pitch Fest, plus an awards ceremony for 200+ attendees." },
    angle: {
      partnerships: "Thirty writers and fifty buyers in one room is a two-sided marketplace, run by hand. Both sides had to leave with a reason to come back.",
      ip: "A front-row seat to how buyers react to pitches, thirty writers at a time."
    },
    coll: ["partners", "iplab"], tags: "swa screenwriters association pitch fest event production houses" },

  { id: "studios", title: "Murary Studios", font: "bebas", kind: "Company · Founder", meta: ["Jul 2024 to Jun 2026", "Mumbai and remote", "GST and Udyam registered"], motif: "clap", pal: 0,
    logline: "My registered production company. Founder, brand strategy and creative consultant.",
    facts: {
      problem: "Wanting to run a studio and actually registering, filing for and operating one are different claims. The second is checkable.",
      did: "Registered with GST and Udyam, delivered client work and issued experience letters. Delivered 20+ advertising campaigns, served 5+ entertainment clients and scripted 30+ ad films.",
      trade: "Registration, filings, contracts and paying people on time are hours not spent directing. They are also why the business half of my work is not theoretical.",
      result: "A registered, operating production company in my own name."
    },
    angle: {
      ip: "Registered, filing and operating: the business half of making stories is not theoretical for me.",
      strategy: "30+ ad films scripted and brand strategy for 20+ companies: strategy that had to ship.",
      partnerships: "Three agencies brought me to 20+ client companies. Partnerships are how a small studio scales."
    },
    coll: ["partners"], tags: "company founder studio ad films brand strategy agency clients" },

  { id: "jackfruit", title: "Jackfruit Digital", font: "bebas", kind: "Agency · Internship", meta: ["Feb 2022 to Apr 2023", "Digital agency", "20+ deliverables"], motif: "burst", pal: 4,
    logline: "20+ marketing deliverables, many clients, many briefs.",
    facts: { problem: "Agency work is volume under deadline: many clients, many briefs, all at once.", did: "Delivered 20+ marketing deliverables, coordinated influencer campaigns and ran campaign calendars. Together with Murary Studios, that makes 40+ campaigns." },
    angle: {
      partnerships: "Agency rhythm: many clients, many briefs, all at once, and every one of them a relationship.",
      strategy: "Many small creative bets, shipped fast and judged on numbers."
    },
    coll: ["partners"], tags: "agency campaigns internship advertising marketing" },

  { id: "comedy", title: "Comedy Club", font: "bebas", kind: "Community · Founding team", meta: ["Community", "2 weeks", "70+ members"], motif: "mic", pal: 2,
    logline: "From under 15 members to 70+ in two weeks.",
    facts: { result: "Grew the club from under 15 members to 70+ in two weeks." },
    angle: { partnerships: "Community growth is partnership work: momentum compounds when people bring people." },
    coll: ["partners"], tags: "community comedy club growth members" },

  { id: "wga", title: "Writers vs Studios", font: "fraunces", kind: "Case analysis · 2023 WGA strike", meta: ["Case study", "Negotiation", "AI policy"], motif: "scales", pal: 0,
    hook: "148 days on strike. What the AI clause actually protected.",
    credit: "Group 10 presentation. I presented the AI clause.",
    logline: "Why the studios' plan to wait the writers out failed, and what the AI clause actually protected.",
    facts: {
      problem: "In 2023, Hollywood writers struck for 148 days over falling streaming pay and AI. We analysed how each side fought (Thomas-Kilmann) and where each side's power came from (French and Raven).",
      did: "My part was the AI clause: was it a compromise or a collaboration?",
      trade: "The neat answer would have been that writers won. The honest one: they won on credit and pay, and compromised on training data.",
      result: "Mostly collaboration. Writers did not want an AI ban. They protected credit and pay: AI cannot write or rewrite scripts, AI material is not source material, and studios cannot force writers to use it. Training on their scripts was the one thing deferred."
    },
    angle: {
      ip: "Writers protected credit and pay, not a ban. Any AI policy for IP has to start there.",
      strategy: "Mapped how each side fought (Thomas-Kilmann) and where its power came from (French and Raven).",
      partnerships: "Talent is the most important partner a studio has. This is what it costs when that partnership breaks."
    },
    coll: ["strategy", "iplab"], tags: "wga strike writers studios ai hollywood negotiation case streaming" },

  { id: "urban", title: "Urban Company: Sector Map", font: "fraunces", kind: "Sector analysis · Team", meta: ["Financials", "Filings only", "Team of 8"], motif: "layers", pal: 5,
    credit: "Group 5 team deliverable.",
    logline: "A filings-only breakdown that found the opposite of the headline.",
    facts: {
      problem: "A home-services platform is three businesses at once: a marketplace, a gig workforce and a compliance operation. Most coverage collapses them into one story.",
      did: "A five-layer sector map and a financial dataset traceable to official filings, plus a corrected three-part GST exposure breakdown.",
      trade: "Much of the public data on labour, GST and workforce size was contested or came from weak aggregators. Evidence strength became its own column, and claims we could not source were cut instead of hedged.",
      result: "FY26 revenue of ₹1,555.54 cr, up about 35.9%. Core adjusted EBITDA was about ₹44 cr positive in Q3, while the ₹234.81 cr FY26 loss came mostly from scaling InstaHelp. A capital-allocation story, not a broken business."
    },
    angle: {
      strategy: "Split one company into three businesses and found a capital-allocation story where headlines saw a broken one.",
      partnerships: "A platform's workers, regulators and customers are three different partnerships. The map shows each."
    },
    coll: ["strategy"], tags: "urban company sector analysis financials gst marketplace filings" },

  { id: "trustmrr", title: "Where Should the Next Startup Get Built?", font: "fraunces", kind: "Data analysis · 1,000 rows", meta: ["Strategy deck", "8-chart dashboard", "React"], motif: "bars", pal: 1,
    logline: "1,000 startups: the most crowded category was nearly the least monetised.",
    facts: {
      problem: "Category volume tells you where people are building, which is close to the opposite of where the money is.",
      did: "A ten-slide, conclusion-first strategy deck and an 8-chart React dashboard on the TrustMRR 1,000-row dataset.",
      trade: "Led with the decision instead of the method, and gave the data gap its own slide: 27% of records had no category tag.",
      result: "AI was the most crowded category at 197 startups and a $446 median MRR. Education had 30 at $2,141. B2B beat B2C on every axis: $1,036 against $181 median MRR."
    },
    details: ["Related: a scan of 8,782 startup listings found 57% with zero monthly recurring revenue"],
    angle: {
      strategy: "Volume is not value: the most crowded category was nearly the least monetised. Content slates fall into the same trap.",
      ip: "Where demand outruns supply is where new IP should go. The same scan works on genres."
    },
    coll: ["strategy"], tags: "data dashboard startups mrr analysis react trustmrr" },

  { id: "control", title: "Control Plane Before Capability", font: "fraunces", kind: "Case study · AI governance", meta: ["Simulation", "90 days", "Scored 56/60"], motif: "ring", pal: 3,
    logline: "A 90-day AI rollout simulation, and the principle I would defend from it.",
    facts: {
      problem: "A fixed budget and nine workflows: decide what to automate, what to augment and what stays human, then survive a vendor constraint and a live incident.",
      did: "Spent on evaluation, monitoring and staff adoption before adding a third capability.",
      trade: "Less visible capability, in exchange for knowing when something breaks.",
      result: "56 of 60 points. When the system served an outdated allergen policy on day 61, the monitoring I had funded made the root cause findable, and I ruled to pause rather than patch."
    },
    angle: {
      strategy: "Spent on evaluation and monitoring before capability, and paused instead of patching when it broke.",
      ip: "Anything that touches rights or royalties gets a named human owner and monitoring before it gets automation."
    },
    coll: ["strategy", "iplab"], tags: "ai governance case study simulation rollout" },

  { id: "cmo", title: "CMO Prospecting Engine", font: "grotesk", kind: "Sales automation · Python", meta: ["Python", "B2B", "100 leaders"], motif: "funnel", pal: 2,
    logline: "A B2B enrichment pipeline built around real platform limits, not a clean demo.",
    facts: {
      problem: "Building a verified list of 100 marketing leaders sounds solved. It is not: enrichment APIs are plan-gated, some tools return data you cannot read programmatically, and credits run out mid-run.",
      did: "A working enrichment script and a target workbook, with every blocked path documented.",
      trade: "Fewer than half of large Indian companies use the literal title Chief Marketing Officer, so the search ran a broad set of title variants instead of one label.",
      result: "The constraint map turned out more valuable than the list: which tool fails at which layer, and why."
    },
    angle: {
      partnerships: "Partner scouting is prospecting: search for behaviour, not one label, and stay inside each platform's rules.",
      strategy: "The constraint map was worth more than the list: know which tool fails where before you scale."
    },
    coll: ["build", "partners"], tags: "python b2b leads prospecting sales enrichment" },

  { id: "makeflow", title: "Urban Services Booking Workflow", font: "grotesk", kind: "Live automation · Make", meta: ["Make", "Webhook", "Router"], motif: "router", pal: 5,
    credit: "Group 5 team deliverable, eight contributors.",
    logline: "A published Make scenario that routes bookings by type, with no human triage step.",
    facts: {
      problem: "A booking arrives as a form. Someone has to read it, decide which team it belongs to, log it and tell that team. By hand, that breaks the moment volume moves.",
      did: "A webhook trigger, one router and filtered branches. Each branch writes a timestamped record to a data store and sends a typed notification.",
      trade: "One router with an explicit filter per branch instead of nested conditions. More branches as the catalogue grows, but every route stays readable for whoever maintains it next.",
      result: "A live, publicly shared scenario."
    },
    links: [{ l: "Open the live scenario", h: "https://eu1.make.com/public/shared-scenario/Ntr7hg2Ik6b/urban-services-booking-workflow" }],
    angle: {
      strategy: "Rules-based routing frees people for the calls that need judgment.",
      partnerships: "Partner requests, deal-desk questions and renewals can be routed the same way."
    },
    coll: ["build"], tags: "automation make workflow booking no-code" },

  { id: "transcribe", title: "transcribe-to-md", font: "grotesk", kind: "Open source · Claude Skill", meta: ["Open source", "Python", "faster-whisper"], motif: "wave", pal: 3,
    logline: "Long recordings to timestamped Markdown, on machines that should not be able to handle them.",
    facts: {
      problem: "Hand a two-hour lecture to Whisper the obvious way and a memory-limited machine kills the process.",
      did: "A published Claude Skill using faster-whisper, stream-copy chunking, one model reused across chunks, and timestamps offset back to their true position.",
      trade: "A slightly smaller model, in exchange for a job that finishes reliably instead of failing at 80%.",
      result: "Handles recordings of 2 hours and more at a flat ~1GB of memory."
    },
    angle: {
      ip: "Story meetings, pitches and interviews become searchable text the same day.",
      strategy: "Research moves faster when every conversation becomes searchable text."
    },
    coll: ["build"], tags: "whisper transcription claude skill open source python" },

  { id: "mdpdf", title: "md-to-pdf", font: "grotesk", kind: "Open source · Claude Skill", meta: ["Open source", "Documents", "Three styles"], motif: "page", pal: 2,
    logline: "Markdown to a PDF that looks typeset, not machine-dumped.",
    facts: {
      problem: "The one-line pandoc command leaves black boxes for special characters, tables running off the page, no page numbers and stranded headings.",
      did: "A published Claude Skill that routes through HTML, normalises Unicode first, offers three styles and breaks tables on rows.",
      trade: "Less fine typographic control than LaTeX, for a dependency that installs in seconds and degrades gracefully.",
      result: "Tested on live documents. Two real bugs found in testing are documented as design decisions in the repo."
    },
    angle: { strategy: "Memos and reports that look finished, straight from notes." },
    coll: ["build"], tags: "markdown pdf claude skill open source documents" }
];
const byId = Object.fromEntries(T.map(t => [t.id, t]));

/* ---------- the trailer script (video CV, ~2 min at 2.5 words a second) ---------- */
const SCRIPT = [
  { sec: "Hook", vis: "Extreme close-up: a hand hovers over a pawn.", bg: "img", lines: [
    "In my short film, a grandmaster asks a prodigy to lose the final.",
    "I wrote it and directed it. Then I learned the harder game: what happens to a story after the credits roll."] },
  { sec: "Story", vis: "The edit desk. Storyboards on the wall.", bg: "frames", lines: [
    "I'm Prakhar Murary.",
    "I trained in screenwriting at Whistling Woods, where I ranked third, and in animation and VFX at Frameboxx.",
    "Then I founded Murary Studios: 30-plus ad films scripted, and brand strategy for over 20 companies across three agencies."] },
  { sec: "IP", vis: "Festival laurels, then the film in two languages, side by side.", bg: "chess", lines: [
    "Pralavya's Sacrifice won Best Narrative Director at the Goa Short Film Festival, a Special Festival Mention at the 16th Dada Saheb Phalke Film Festival, and 13 awards and nominations in all.",
    "I hold every right, music included. I cut it in Hindi and in English, and now I'm taking it to distributors.",
    "That's IP work: protect it, package it, place it."] },
  { sec: "Partnerships", vis: "Pitch Fest photos, then a campaign montage.", bg: "venn", lines: [
    "Partnerships are how stories travel.",
    "At the Screenwriters Association Pitch Fest, I coordinated 30 screenwriters and 50 production houses.",
    "Across Murary Studios and Jackfruit Digital, I've worked on over 40 campaigns.",
    "I like rooms where both sides leave with a reason to come back."] },
  { sec: "Strategy", vis: "Screen captures: a case memo, a dashboard, a storyboard tool.", bg: "bars", lines: [
    "Strategy is where I test instinct against numbers.",
    "I've broken down how the 148-day writers' strike rewrote the rules on AI, analysed 8,782 startup listings, and shipped AI tools of my own.",
    "I run everything on systems: SOPs, frameworks, checklists. Even this video."] },
  { sec: "Close", vis: "Back to the board. The pawn moves.", bg: "img", lines: [
    "Today I'm at Masters' Union, in the PGP in Technology and Business Management.",
    "Next, I want to do this at scale, in IP, strategy or partnerships at a streaming platform or studio: deciding which stories get made, how they travel, and who they travel with.",
    "Let's make something worth watching."] }
];

/* ---------- cover art ---------- */
const PAL = [
  ["#0b2a6b", "#050a1f", "#4f9dff"], ["#3b2a0b", "#0d0904", "#f2c14e"], ["#0d3b3a", "#04100f", "#3de0c0"],
  ["#2b1658", "#0a0718", "#a77bff"], ["#4a1230", "#12060d", "#ff6aa8"], ["#10304d", "#060d16", "#62c6ff"]
];
const C = "#f6f3ee";
const MOTIF = {
  crest: A => `<path d='M105 52h90v62c0 40-27 63-45 74c-18-11-45-34-45-74z' fill='rgba(245,239,230,.12)' stroke='${C}' stroke-width='2.5'/><path d='M114 128l36-27 36 27' fill='none' stroke='${A}' stroke-width='8' stroke-linejoin='round' stroke-linecap='round'/><circle cx='150' cy='80' r='9' fill='${A}'/><g fill='${C}' opacity='.75'><rect x='214' y='70' width='42' height='8' rx='4'/><rect x='221' y='86' width='28' height='8' rx='4'/><rect x='228' y='102' width='14' height='8' rx='4'/></g>`,
  frames: A => { let s = ""; [56, 96, 136].forEach((y, r) => { for (let c = 0; c < 5; c++) { const hot = r === 1 && c % 2 === 0; s += `<rect x='${38 + c * 46}' y='${y}' width='38' height='26' rx='3' fill="${hot ? A : "rgba(245,239,230," + (0.18 + r * 0.06) + ")"}"/>`; } }); return s + `<path d='M38 182h228' stroke='${A}' stroke-width='2' stroke-dasharray='5 4' opacity='.7'/>`; },
  chess: A => { let s = ""; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) s += `<rect x='${90 + c * 30}' y='${62 + r * 30}' width='30' height='30' fill="${(r + c) % 2 ? "rgba(245,239,230,.08)" : "rgba(245,239,230,.22)"}"/>`; return s + `<circle cx='150' cy='118' r='44' fill='${A}' opacity='.28'/><circle cx='150' cy='92' r='13' fill='${C}'/><path d='M133 150c3-26 10-36 17-42c7 6 14 16 17 42z' fill='${C}'/><rect x='126' y='150' width='48' height='10' rx='3' fill='${C}'/>`; },
  scales: A => `<path d='M150 52v128' stroke='${C}' stroke-width='4'/><path d='M88 80l124-16' stroke='${C}' stroke-width='4' stroke-linecap='round'/><path d='M88 80l-20 42M88 80l20 42M212 64l-20 40M212 64l20 40' stroke='${C}' stroke-width='1.6' opacity='.7'/><path d='M64 122h48a24 12 0 0 1-48 0z' fill='${A}'/><path d='M188 104h48a24 12 0 0 1-48 0z' fill='rgba(245,239,230,.8)'/><rect x='118' y='178' width='64' height='9' rx='4.5' fill='${C}'/><circle cx='150' cy='52' r='6' fill='${A}'/>`,
  layers: A => `<g stroke='rgba(255,255,255,.25)' fill='rgba(255,255,255,.07)'><rect x='66' y='50' width='168' height='20' rx='4'/><rect x='52' y='76' width='196' height='20' rx='4'/><rect x='80' y='128' width='140' height='20' rx='4'/></g><rect x='38' y='102' width='224' height='20' rx='4' fill='${C}'/><rect x='94' y='154' width='112' height='20' rx='4' fill='${A}' opacity='.6'/><path d='M150 186v12M144 192l6 7 6-7' stroke='${A}' stroke-width='2.4' fill='none' stroke-linecap='round'/>`,
  bars: A => `<g><rect x='56' y='62' width='38' height='118' rx='3' fill='${C}'/><rect x='108' y='122' width='38' height='58' rx='3' fill='rgba(245,239,230,.6)'/><rect x='160' y='155' width='38' height='25' rx='3' fill='${A}'/><rect x='212' y='170' width='38' height='10' rx='3' fill='rgba(245,239,230,.35)'/></g><path d='M44 155h220' stroke='${A}' stroke-width='1.6' stroke-dasharray='5 4'/><path d='M44 180h220' stroke='rgba(255,255,255,.4)'/>`,
  funnel: A => `<path d='M64 52h172l-52 58v52l-68 22v-74z' fill='rgba(245,239,230,.14)' stroke='rgba(255,255,255,.4)' stroke-width='1.6'/><g stroke='${A}' stroke-width='3' stroke-linecap='round'><path d='M34 70l14 14M48 70l-14 14M254 70l14 14M268 70l-14 14M254 120l14 14M268 120l-14 14'/></g><circle cx='150' cy='196' r='11' fill='${C}'/><path d='M145 196l4 4 7-8' stroke='#111' stroke-width='2.2' fill='none' stroke-linecap='round' stroke-linejoin='round'/>`,
  router: A => `<path d='M74 120h52M174 120l50-42M174 120l50 42' stroke='rgba(255,255,255,.45)' stroke-width='2.4' fill='none'/><circle cx='60' cy='120' r='14' fill='${C}'/><rect x='132' y='102' width='36' height='36' rx='6' transform='rotate(45 150 120)' fill='${A}'/><circle cx='236' cy='72' r='14' fill='${A}'/><circle cx='236' cy='168' r='14' fill='rgba(245,239,230,.8)'/><g fill='rgba(255,255,255,.3)'><rect x='210' y='94' width='52' height='5' rx='2.5'/><rect x='210' y='190' width='52' height='5' rx='2.5'/></g>`,
  wave: A => { let s = ""; for (let i = 0; i < 46; i++) { const x = 34 + i * 5.2, a = Math.abs(Math.sin(i * .9) * Math.cos(i * .31) + Math.sin(i * .17)), h = 8 + a * 46, hot = i >= 16 && i < 30; s += `<rect x='${x.toFixed(1)}' y='${(118 - h / 2).toFixed(1)}' width='3' height='${h.toFixed(1)}' rx='1.5' fill="${hot ? A : "rgba(245,239,230,.55)"}"/>`; } return s + `<path d='M34 176h232' stroke='rgba(255,255,255,.3)'/>`; },
  page: A => `<path d='M98 42h80l26 26v122H98z' fill='rgba(245,239,230,.92)'/><path d='M178 42v26h26' fill='rgba(0,0,0,.18)'/><g fill='#2a2420'><rect x='112' y='66' width='56' height='7' rx='2'/><rect x='112' y='86' width='78' height='4' rx='2' opacity='.55'/><rect x='112' y='96' width='70' height='4' rx='2' opacity='.55'/><rect x='112' y='106' width='76' height='4' rx='2' opacity='.55'/><rect x='112' y='122' width='78' height='26' rx='2' opacity='.18'/><rect x='112' y='156' width='64' height='4' rx='2' opacity='.55'/></g><circle cx='151' cy='178' r='6' fill='${A}'/>`,
  ring: A => `<g fill='rgba(255,255,255,.14)' stroke='rgba(255,255,255,.3)'><rect x='52' y='44' width='52' height='34' rx='5'/><rect x='124' y='44' width='52' height='34' rx='5'/><rect x='196' y='44' width='52' height='34' rx='5'/></g><circle cx='150' cy='61' r='24' fill='none' stroke='${A}' stroke-width='2'/><path d='M78 78v26M150 85v19M222 78v26' stroke='rgba(255,255,255,.3)' stroke-width='1.5'/><rect x='38' y='106' width='224' height='58' rx='6' fill='rgba(8,7,11,.6)' stroke='${A}' stroke-width='1.6'/><path d='M54 140h22l9-18 9 32 9-24 9 12h20' stroke='${A}' stroke-width='2' fill='none' stroke-linecap='round' stroke-linejoin='round'/><circle cx='232' cy='128' r='8' fill='${C}'/><path d='M224 146a8 8 0 0 1 16 0z' fill='${C}'/>`,
  film: A => { let s = `<rect x='30' y='78' width='240' height='92' fill='rgba(8,7,11,.7)' stroke='rgba(255,255,255,.3)'/>`; for (let i = 0; i < 12; i++) s += `<rect x='${38 + i * 20}' y='84' width='10' height='8' rx='1.5' fill='rgba(255,255,255,.45)'/><rect x='${38 + i * 20}' y='156' width='10' height='8' rx='1.5' fill='rgba(255,255,255,.45)'/>`; return s + `<circle cx='150' cy='124' r='22' fill='${A}'/><path d='M144 113v22l18-11z' fill='#111'/>`; },
  clap: A => `<rect x='80' y='100' width='140' height='88' rx='6' fill='rgba(245,239,230,.14)' stroke='${C}' stroke-width='2'/><path d='M80 100l132-34 6 22-132 34z' fill='${C}'/><g fill='#111'><path d='M100 95l14-3 10 18-14 3zM132 87l14-3 10 18-14 3zM164 79l14-3 10 18-14 3z'/></g><g fill='${A}'><rect x='96' y='126' width='60' height='7' rx='3'/><rect x='96' y='144' width='96' height='5' rx='2.5' opacity='.6'/><rect x='96' y='158' width='76' height='5' rx='2.5' opacity='.6'/></g>`,
  burst: A => `<g fill='none' stroke='${C}'><circle cx='104' cy='120' r='22' opacity='.9' stroke-width='2.5'/><circle cx='104' cy='120' r='46' opacity='.45' stroke-width='2'/><circle cx='104' cy='120' r='70' opacity='.2' stroke-width='2'/></g><path d='M150 104l74-36v104l-74-36z' fill='${A}'/><rect x='132' y='104' width='20' height='32' rx='3' fill='${C}'/><path d='M146 136l10 30' stroke='${C}' stroke-width='6' stroke-linecap='round'/>`,
  venn: A => `<circle cx='122' cy='120' r='50' fill='rgba(245,239,230,.14)' stroke='${C}' stroke-width='2.5'/><circle cx='178' cy='120' r='50' fill='${A}' opacity='.5'/><circle cx='178' cy='120' r='50' fill='none' stroke='${C}' stroke-width='2.5'/><path d='M150 78.6a50 50 0 0 1 0 82.8a50 50 0 0 1 0-82.8z' fill='${C}' opacity='.9'/><g fill='${C}' opacity='.7'><circle cx='96' cy='104' r='4'/><circle cx='108' cy='134' r='4'/><circle cx='88' cy='128' r='4'/><circle cx='204' cy='104' r='4'/><circle cx='196' cy='136' r='4'/><circle cx='214' cy='122' r='4'/></g>`,
  mic: A => `<rect x='132' y='50' width='36' height='70' rx='18' fill='${C}'/><g stroke='#111' stroke-width='2' opacity='.35'><path d='M136 70h28M136 80h28M136 90h28'/></g><path d='M116 100a34 34 0 0 0 68 0' fill='none' stroke='${C}' stroke-width='5' stroke-linecap='round'/><path d='M150 134v30M126 166h48' stroke='${C}' stroke-width='5' stroke-linecap='round'/><g stroke='${A}' stroke-width='4' stroke-linecap='round'><path d='M98 72l-18-10M96 100H72M204 72l18-10M206 100h24'/></g>`,
  case: A => `<rect x='82' y='88' width='136' height='88' rx='9' fill='rgba(245,239,230,.14)' stroke='${C}' stroke-width='2.5'/><path d='M124 88V74a7 7 0 0 1 7-7h38a7 7 0 0 1 7 7v14' fill='none' stroke='${C}' stroke-width='2.5'/><path d='M82 122h136' stroke='${C}' stroke-width='2' opacity='.55'/><circle cx='150' cy='122' r='16' fill='${A}'/><path d='M143 114h14M143 119h14M146 114c6 0 8 3 8 5s-2 5-8 5l9 8' fill='none' stroke='#111' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/><g fill='${A}' opacity='.8'><circle cx='240' cy='70' r='7'/><circle cx='252' cy='92' r='5'/><circle cx='60' cy='160' r='6'/></g>`,
  play: A => `<circle cx='150' cy='118' r='56' fill='rgba(245,239,230,.08)' stroke='${C}' stroke-width='3'/><circle cx='150' cy='118' r='74' fill='none' stroke='${A}' stroke-width='1.5' opacity='.6'/><path d='M135 90v56l46-28z' fill='${A}'/>`
};
T.forEach(t => { if (!t.card) { t.card = `art/${t.id}-card.avif`; t.full = `art/${t.id}.avif`; t.phone = `art/${t.id}-m.avif`; } });
return { $, $$, esc, RM, YT, thumb, MAIL, REEL, I, ROLES, ROLE_KEYS, COLLS, T, byId, SCRIPT, PAL, C, MOTIF };
})();
