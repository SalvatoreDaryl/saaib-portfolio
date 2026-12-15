/* Saaib portfolio - photo album pages data for the About section
   Classic script: top-level names are shared with the other files in js/ (load order is set in index.html).

   HOW TO CUSTOMISE:
   - Edit, add, or remove spreads in ABOUT_PAGES below.
   - `art` can be "cabin", "desk", or "night" (or add a custom `image` URL/path). */

const ABOUT_PAGES = [
  {
    pageNo: "PAGE 01 / 03",
    tag: "INTRODUCTION",
    title: "HELLO, I'M SAAIB",
    art: "cabin",
    caption: "A quiet sunset by the lake — placeholder snapshot 01.",
    image: "",
    heading: "PLAYER PROFILE",
    body:
      "Placeholder bio: Hi, I am Saaib, a creative developer and designer from Pakistan. I mix marketing instincts with hands-on code to build memorable websites and interactive experiences.",
    notes: [
      ["CLASS", "Creative Developer / Designer"],
      ["BASE", "Pakistan"],
      ["CRAFT", "Interactive Web & UI Design"],
    ],
  },
  {
    pageNo: "PAGE 02 / 03",
    tag: "BEHIND THE SCENES",
    title: "CRAFT & CURIOSITIES",
    art: "desk",
    caption: "Camera, journal, and late-night experiments — placeholder snapshot 02.",
    image: "",
    heading: "HOW I WORK",
    body:
      "Placeholder story: Write a short note here about what inspires your work, how you approach design and development, and what kind of projects you enjoy building most.",
    notes: [
      ["FOCUS", "Playful, detail-rich interfaces"],
      ["SIDE QUEST", "Tinkering with electronics"],
      ["STUDY", "BS Computer Science, Air University"],
    ],
  },
  {
    pageNo: "PAGE 03 / 03",
    tag: "FIELD NOTES",
    title: "SNAPSHOTS & BEYOND",
    art: "night",
    caption: "Starry skies & fireflies — placeholder snapshot 03.",
    image: "",
    heading: "CURRENTLY",
    body:
      "Placeholder closing page: Share a few personal favorites, current goals, or an invitation to explore the rest of the cabin and send a message.",
    notes: [
      ["EXPLORING", "Creative coding & pixel art"],
      ["COLLECTING", "Cameras, vinyl & good stories"],
      ["NEXT", "Open to new quests & collaborations"],
    ],
  },
];
