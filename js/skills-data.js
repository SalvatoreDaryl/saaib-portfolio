/* Saaib portfolio - skills vinyl discs data for the interactive music player
   Classic script: top-level names are shared with the other files in js/ (load order is set in index.html).

   HOW TO CUSTOMISE:
   - Edit, add, or remove discs in SKILL_DISCS below.
   - Each disc represents a vinyl record that can be inserted into the turntable. */

const SKILL_DISCS = [
  {
    id: "technical",
    code: "SIDE A",
    title: "TECHNICAL SKILLS",
    short: "TECH",
    subtitle: "Front-end, canvas craft & core engineering",
    color: "#59d3c3",
    shade: "#265e59",
    sleeve: "#243b52",
    tracks: [
      {
        name: "FRONT-END",
        detail: "React, TypeScript, HTML5, CSS3, and responsive interfaces",
      },
      {
        name: "CREATIVE CANVAS",
        detail: "HTML5 2D Canvas, pixel-art rendering, and custom game UI loops",
      },
      {
        name: "DEPLOY & WORKFLOW",
        detail: "Git, GitHub, Vercel, Lovable, and static site optimization",
      },
      {
        name: "CORE CS",
        detail: "Data structures, algorithms, and clean modular architecture",
      },
    ],
  },
  {
    id: "soft",
    code: "SIDE B",
    title: "SOFT SKILLS",
    short: "SOFT",
    subtitle: "Communication, empathy & creative problem solving",
    color: "#ffd27a",
    shade: "#8f6e3a",
    sleeve: "#4b3859",
    tracks: [
      {
        name: "COMMUNICATION",
        detail: "Translating client goals into clear, actionable product scopes",
      },
      {
        name: "PROBLEM SOLVING",
        detail: "Breaking complex bugs and UX bottlenecks into simple steps",
      },
      {
        name: "CREATIVE DIRECTION",
        detail: "Blending indie-game storytelling with memorable web design",
      },
      {
        name: "COLLABORATION",
        detail: "Working smoothly across design, code, and iterative feedback",
      },
    ],
  },
  {
    id: "strategy",
    code: "BONUS LP",
    title: "STRATEGY & STUDY",
    short: "STUDY",
    subtitle: "Digital strategy, education & side quests",
    color: "#e8648a",
    shade: "#7a2c46",
    sleeve: "#355341",
    tracks: [
      {
        name: "DIGITAL STRATEGY",
        detail: "Marketing instincts and positioning for small businesses",
      },
      {
        name: "PRODUCT DESIGN",
        detail: "User-first layouts that balance personality with clarity",
      },
      {
        name: "STUDY",
        detail: "BS Computer Science, Air University",
      },
      {
        name: "SIDE QUESTS",
        detail: "Tinkering with electronics and late-night creative experiments",
      },
    ],
  },
];
