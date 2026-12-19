// All editable site content lives here. Change text in this file; components read from it.

// Contact details are NOT stored in this repo. They come from build-time env vars:
// set them in Cloudflare Pages (Settings → Variables) and in a local .env.local (see .env.example).
// Note: they are still visible on the built site, by design; this only keeps them out of git.
const env = import.meta.env;

/** WhatsApp number in international format, digits only (e.g. 919876543210). */
export const WHATSAPP_NUMBER: string = (env.VITE_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

export const contact = {
  email: env.VITE_CONTACT_EMAIL ?? "",
  /** Display format, e.g. "+91 98765 43210" */
  phone: env.VITE_CONTACT_PHONE ?? "",
};

/** Public GitHub repo URL. Leave empty until the repo is public; the link is hidden while empty. */
export const REPO_URL = "https://github.com/abhilashkakumanu1/kutuhalam";

/** Path of the full curriculum PDF in public/ (built with `npm run curriculum`). */
// Documents are versioned like Docker images (see scripts/release-docs.mjs, src/releases.json):
// /docs/v1.2.0/<file> is permanent; /docs/latest/<file> always points at the newest release.
import releasesData from "./releases.json";

export type DocKey = "curriculum" | "student" | "teacher";
export type Release = {
  version: string;
  date: string;
  commit: string;
  summary: string;
  files: Partial<Record<DocKey, string>>;
};
export const releases = releasesData.releases as unknown as Release[]; // newest first
export const latestRelease: Release | undefined = releases[0];
export const docUrl = (key: DocKey, tag = "latest") => `/docs/${tag}/${releasesData.documents[key].file}`;
export const CHANGELOG_URL = "https://github.com/abhilashkakumanu1/kutuhalam/blob/main/CHANGELOG.md";

export const documents: { key: DocKey; title: string; who: string; desc: string }[] = [
  {
    key: "curriculum",
    title: "Curriculum",
    who: "The plan",
    desc: "Goals, principles, the 12-week calendar and every session planned minute by minute.",
  },
  {
    key: "student",
    title: "Student notes",
    who: "For students",
    desc: "Readable notes for each session: the idea explained, examples, diagrams, key words and check-yourself questions.",
  },
  {
    key: "teacher",
    title: "Teacher edition",
    who: "For teachers",
    desc: "The student notes plus answers, background, common misconceptions and the session plan, side by side.",
  },
];

export const openCurriculum = {
  heading: "The whole curriculum is open",
  body: "Every session plan, materials list, project guide and the demo-day run sheet: the same document we teach from. Free to read, use and adapt for your school, club or neighbourhood, with credit.",
  contents: [
    "Goals and teaching principles",
    "All 22 track sessions, rehearsal and demo day, planned minute by minute",
    "Thinking tool, materials and safety notes for each session",
    "Weekly rituals: reading circle, roundtables, guest speakers, stage time",
    "Project guides with “look-fors” instead of marks",
    "Demo-day run sheet and full materials list",
  ],
  license: "Curriculum shared under CC BY-SA 4.0",
};

export const site = {
  name: "Kutuhalam",
  telugu: "కుతూహలం",
  meaning: "curiosity",
  tagline: "Mental models for a well-rounded mind.",
  intro:
    "A 3-month (12-week), in-person boot camp in Vijayawada where Class 8, 9 and 10 students learn thinking tools from money, engineering, science, math, geography, farming, reading and speaking, and learn to use them across subjects.",
  url: "https://kutuhalam.abhilashkakumanu.com",
};

export const keyFacts = [
  { label: "Who", value: "Class 8–10", note: "ages ~13–16" },
  { label: "Length", value: "3 months", note: "12 weeks · ≈ 42 hours" },
  { label: "When", value: "Wed + Sat", note: "1.5 h + 2 h" },
  { label: "Where", value: "Vijayawada", note: "in person, venue TBA" },
  { label: "Batch", value: "25–30 students", note: "teams of 5" },
];

export const why = {
  heading: "Made to sit beside school, not against it",
  body: "School teaches subjects. Kutuhalam helps students connect them. A budget uses the same maths as a growth chart; a robot needs the same patience as a seedling. We pick tools from many fields so students start to see how ideas link up, and grow into curious, confident, well-rounded people.",
  points: [
    { title: "Complements school", text: "Nothing here contradicts what is taught in class. Many sessions make school topics feel real." },
    { title: "No marks, no exams", text: "Students are judged by what they build, grow, explain and present, never by a score." },
    { title: "Hands-on, every session", text: "Every idea comes with something to make, test, plant, chart or say out loud." },
    { title: "Thinking tools, not just topics", text: "Each track names the mental model it teaches, so students can carry it into other subjects." },
  ],
};

export type TrackId = "finance" | "mechatronics" | "science" | "math" | "geography" | "grow";

export interface Module {
  title: string;
  activity?: string;
}

export interface Track {
  id: TrackId;
  name: string;
  sessions: string;
  /** The mental model / thinking tool this track teaches */
  model: string;
  modelExplain: string;
  color: "turmeric" | "chilli" | "leaf" | "peacock" | "indigo" | "sky";
  featured?: boolean;
  modules: Module[];
  notes?: string[];
}

export const tracks: Track[] = [
  {
    id: "finance",
    name: "Finance",
    sessions: "7 sessions · the pivot",
    model: "Compounding & trade-offs",
    modelExplain:
      "Small things grow over time, and every choice has a cost. The same idea explains savings, loans, habits, plant growth and learning.",
    color: "turmeric",
    featured: true,
    modules: [
      { title: "The story of money: barter → coins → paper → banks → UPI → digital rupee", activity: "Barter market game" },
      { title: "Needs vs wants, budgeting", activity: "Build a monthly budget from pocket money" },
      { title: "Inflation", activity: "Ask parents and grandparents what things cost; chart chai, petrol and gold prices over 30 years" },
      { title: "Interest and time value of money: simple vs compound, FDs, loans, EMIs, Rule of 72", activity: "Compare two loan offers; “₹100 today or ₹110 next year?”" },
      { title: "Saving and investing: FD, gold, mutual funds, stocks, risk vs return", activity: "Start a virtual ₹1 lakh paper portfolio, tracked until demo day" },
      { title: "Ways to earn; price, cost, profit", activity: "Plan the team mini-business" },
      { title: "Money safety: UPI fraud, OTP scams, too-good-to-be-true offers", activity: "Spot-the-scam game" },
    ],
  },
  {
    id: "mechatronics",
    name: "Mechatronics",
    sessions: "6 sessions",
    model: "Systems & feedback loops",
    modelExplain:
      "Input → process → output, then adjust. Break a big machine into small parts, test each, and tune using what you observe.",
    color: "chilli",
    modules: [
      { title: "Circuits and breadboards", activity: "Battery, LED, resistor; series vs parallel" },
      { title: "Potentiometer and switches", activity: "LED dimmer, buzzer tone control" },
      { title: "Sensors", activity: "LDR night-light, IR obstacle sensor" },
      { title: "Motors, gears and a motor driver", activity: "Build the chassis" },
      { title: "Arduino intro", activity: "Line-follower wiring and code" },
      { title: "Tune and race", activity: "Bonus: a soil-moisture sensor for their plant" },
    ],
  },
  {
    id: "science",
    name: "Science lab",
    sessions: "4 sessions",
    model: "Hypothesis → test → observe",
    modelExplain: "Make a guess, design a fair test, look closely, and change your mind when the evidence says so.",
    color: "peacock",
    modules: [
      { title: "Physics, forces", activity: "Egg-drop challenge" },
      { title: "Physics, light", activity: "Build a mirror periscope" },
      { title: "Chemistry", activity: "Red-cabbage pH indicator (crystal growing as a take-home)" },
      { title: "Biology", activity: "DNA extraction from a banana, onion cells under a phone microscope" },
    ],
    notes: ["Seed germination runs alongside the crop."],
  },
  {
    id: "math",
    name: "Math intuition",
    sessions: "2 sessions",
    model: "See it, then prove it",
    modelExplain: "Pictures before formulas. Estimate first, then check. Spot exponential growth when it hides in plain sight.",
    color: "indigo",
    modules: [
      { title: "Visual proofs", activity: "Why a circle's area is πr² (unrolling rings); Pythagoras by rearranging squares" },
      {
        title: "Growth, chance and estimation",
        activity: "Paper folding (linked to compound interest), probability with dice, estimation puzzles like “How many autos run in Vijayawada?”",
      },
    ],
  },
  {
    id: "geography",
    name: "Geography",
    sessions: "3 sessions",
    model: "Maps & connections",
    modelExplain: "Where something is explains a lot about why it is. Follow rivers, roads and supply chains to see how the world links up.",
    color: "sky",
    modules: [
      { title: "Draw the world map from memory, then fix it", activity: "How to read maps" },
      { title: "India: states, rivers, the Krishna delta", activity: "Why the delta feeds so many people" },
      { title: "Trade and supply chains", activity: "Trace where your phone, clothes and food come from" },
    ],
    notes: [
      "Each team also presents one country (where it is, its past, its role today, what it's known for) during stage-time slots.",
    ],
  },
  {
    id: "grow",
    name: "Grow",
    sessions: "All 12 weeks",
    model: "Patience & small daily steps",
    modelExplain: "Living things don't hurry. Measure, record, care a little every day, and watch steady effort pay off.",
    color: "leaf",
    modules: [
      { title: "Week 1: pick a crop and sow", activity: "Coriander, methi, spinach, tomato, chilli or microgreens; prepare soil" },
      { title: "Weekly growth journal", activity: "Photos, height measurements and a growth chart (links to math)" },
      { title: "Where food comes from", activity: "Dhania seeds → coriander leaves; composting, watering, pests" },
      { title: "Week 12: harvest", activity: "Teams can sell microgreens in the mini-business" },
    ],
  },
];

export const projects = [
  { name: "Line-follower robot", who: "Team", shown: "Robot race, demo day", icon: "robot" },
  { name: "Crop + growth journal", who: "Individual", shown: "Harvest table", icon: "sprout" },
  { name: "Personal budget + paper-portfolio report", who: "Individual", shown: "Finance wall", icon: "coin" },
  { name: "Mini-business (plan, make, price, sell)", who: "Team", shown: "Demo-day stall", icon: "stall" },
  { name: "Science exhibit (explain one experiment)", who: "Team", shown: "Demo day", icon: "flask" },
  { name: "Country presentation", who: "Team", shown: "Stage time", icon: "globe" },
  { name: "Book reflection", who: "Individual", shown: "Reading circle", icon: "book" },
  { name: "Demo-day talk", who: "Individual", shown: "Stage", icon: "mic" },
] as const;

export const weekFormat = {
  wednesday: {
    day: "Wednesday",
    length: "90 min",
    blocks: [
      { mins: 10, label: "Opener", detail: "Plant check, question of the day" },
      { mins: 80, label: "Track session", detail: "Hands-on build, game or experiment" },
    ],
  },
  saturday: {
    day: "Saturday",
    length: "2 hours",
    blocks: [
      { mins: 75, label: "Track session", detail: "Hands-on build, game or experiment" },
      { mins: 15, label: "Reading circle", detail: "Every week" },
      { mins: 30, label: "Rotating ritual", detail: "Roundtable, guest speaker or stage time" },
    ],
  },
};

export const weeks: { week: number; wed: string; sat: string }[] = [
  { week: 1, wed: "Sow crops + story of money", sat: "First circuit" },
  { week: 2, wed: "Budgeting", sat: "World map from memory" },
  { week: 3, wed: "Potentiometers", sat: "Egg-drop challenge" },
  { week: 4, wed: "Inflation", sat: "Visual proofs (πr², Pythagoras)" },
  { week: 5, wed: "Sensors", sat: "pH indicator" },
  { week: 6, wed: "Interest and time value of money", sat: "India and rivers" },
  { week: 7, wed: "Motors and chassis", sat: "Periscope" },
  { week: 8, wed: "Investing + paper portfolios", sat: "Exponential growth, probability" },
  { week: 9, wed: "Arduino + line-follower build", sat: "DNA extraction, microscope" },
  { week: 10, wed: "Ways to earn + mini-business plan", sat: "Trade and supply chains" },
  { week: 11, wed: "Money safety", sat: "Tune and race robots" },
  { week: 12, wed: "Rehearse demo day", sat: "Harvest + demo day with parents" },
];

export const rituals = {
  intro: "45 minutes every Saturday, weeks 1–11. These build the habits that make the rest stick.",
  items: [
    {
      name: "Reading circle",
      freq: "15 min · every week",
      text: "Two novels over 12 weeks (for example Swami and Friends and Wonder), read and talked about together. One-page reflection per book.",
      icon: "book",
    },
    {
      name: "Roundtable",
      freq: "30 min · about 4 times",
      text: "An open discussion on something happening around them: AI in daily life, plastic use, skills vs marks.",
      icon: "chat",
    },
    {
      name: "Guest speaker",
      freq: "30 min · 3–4 times",
      text: "A young founder, doctor, police officer, farmer or banker. Students prepare their questions in advance.",
      icon: "star",
    },
    {
      name: "Stage time",
      freq: "30 min · about 4 times",
      text: "Team country presentations, short talks within teams and team-communication games. Every student speaks at least 3 times, ending with the demo-day talk.",
      icon: "mic",
    },
  ],
};

export const format = {
  fee: "₹6,000",
  feeNote: "for the full program (first batch). Pay in one go, or in two instalments of ₹3,000.",
  covers: ["All 24 sessions, taught in person", "A shopping list and buying guidance every week", "Demo day with parents", "The full curriculum, free and open"],
  materialsNote:
    "Materials are not included. Students find and buy what they need themselves, with a short list from us a week ahead. Many items are already at home, and bigger things like the robot parts are shared by a team of five, so the cost is split. Sourcing, comparing prices and sticking to a budget are part of the learning.",
  details: [
    { k: "Duration", v: "3 months (12 weeks), ~42 hours" },
    { k: "Wednesday", v: "1.5 hours" },
    { k: "Saturday", v: "2 hours" },
    { k: "Batch", v: "25–30 students, teams of 5" },
    { k: "For", v: "Class 8, 9 and 10" },
    { k: "Venue", v: "Vijayawada (to be announced)" },
  ],
};

export const demoDay = {
  heading: "Demo day: the last Saturday",
  body: "Students show what they made, grew and learned. Parents don't just watch. Each parent is paired with a student who isn't their own child and joins the activities.",
  items: ["Robot race", "Harvest table", "Mini-business stalls", "Science exhibits", "Student talks on stage"],
};

export const faq = [
  {
    q: "Is this tuition?",
    a: "No. There is no school syllabus, no marks and no exams. Kutuhalam complements what your child learns at school by connecting ideas across subjects through hands-on work.",
  },
  {
    q: "Will it clash with board exam preparation?",
    a: "It's just Wednesday (1.5 hours) and Saturday (2 hours), with no homework load.",
  },
  {
    q: "Do we need to buy materials?",
    a: "Yes, and finding them is part of the learning. Each week we share a short shopping list in advance. Many items are already at home (newspaper, a banana, a pot). Bigger things like the robot parts are bought and shared by a team of five, so the cost is split. Students compare prices, keep receipts and stay within a budget, with our guidance.",
  },
  {
    q: "How much does it cost?",
    a: "₹6,000 for the full 3-month program for the first batch, which works out to about ₹250 a session. You can pay in two instalments of ₹3,000. Materials are bought separately by students, with our guidance.",
  },
  {
    q: "Does my child need a laptop?",
    a: "Not personally. For the two coding sessions, each team of five needs one laptop, usually brought by one family in the team.",
  },
  {
    q: "Why is finance the main track?",
    a: "Money touches every part of life, and the ideas behind it, like compounding, trade-offs and risk, are some of the most useful mental models there are. They connect to maths, history, everyday decisions and staying safe online. Few students get to learn them before adulthood.",
  },
  {
    q: "Is it online?",
    a: "No. It is fully in person in Vijayawada. The venue will be announced with the first batch.",
  },
  {
    q: "What do parents need to do?",
    a: "Attend demo day on the final Saturday. You'll be paired with another student and join in the activities.",
  },
];

export const classOptions = ["Class 8", "Class 9", "Class 10"];
