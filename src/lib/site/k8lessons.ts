// K–8 lessons, tests, Future Me and the full-year course, brought over from the FinStack IQ 2027 demo (K–8 slice).
// All people and results are made up.

export type K8Slug = "k-2" | "3-5" | "6-8";
export type Q = [q: string, opts: string[], right: number, why?: string];
export type Opt = [text: string, best: 0 | 1, what: string];

export type Step = { label: string } & (
  | { k: "goals" }
  | { k: "story" }
  | { k: "video"; q: string }
  | { k: "sort" }
  | { k: "jars" }
  | { k: "coins" }
  | { k: "pay" }
  | { k: "read"; h: string; p: string[]; q: string }
  | { k: "learn"; h: string; words: [string, string][]; note: string }
  | { k: "plan" }
  | { k: "biz" }
  | { k: "grow" }
  | { k: "acct" }
  | { k: "decide"; s: string; o: Opt[] }
  | { k: "check"; q: Q[]; lv?: { starter: Q[]; master: Q[] } }
  | { k: "team"; h: string; s: string; o: string[]; a: string; roles?: [string, string][] }
  | { k: "move"; q: string }
  | { k: "draw"; h: string; p: string }
);

export type Guide = {
  goal: string[];
  time: [string, string][];
  ask: string[];
  need: string[];
  help: string[];
  look: string;
  home: string;
  std: [string, string][];
};

export type K8Lesson = {
  id: string;
  band: K8Slug;
  /** index into the band's videos and prep videos */
  n: 0 | 1;
  title: string;
  about: string;
  mins: string;
  story?: [string, string][];
  steps: Step[];
  guide: Guide;
  test: { q: Q[]; h: string[] };
};

/* ---------- drawings ---------- */
const coin = (x: number, y: number, r = 13) =>
  `<circle cx="${x}" cy="${y + 2}" r="${r}" fill="#c98a12"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffc857"/><circle cx="${x}" cy="${y}" r="${r * 0.62}" fill="none" stroke="#c98a12" stroke-width="2"/>`;
export const jarArt = (x: number, y: number, n: number, c = "#10B981", s = 1) => {
  let o = "";
  for (let i = 0; i < n; i++) o += coin(27 + (i % 3) * 23, 104 - Math.floor(i / 3) * 24, 11);
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="14" y="0" width="72" height="16" rx="6" fill="${c}"/><path d="M18 18h64q16 8 16 26v62q0 16-16 16H18Q2 122 2 106V44q0-18 16-26z" fill="#e8f7ff" fill-opacity=".28" stroke="#fff" stroke-width="4"/>${o}<path d="M14 46v46" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/></g>`;
};
export const kiteArt = (x: number, y: number, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 60q-16 22 4 38t-2 40" fill="none" stroke="#fff" stroke-width="3"/><path d="M0-60 42-8 0 60-42-8z" fill="#f2384a"/><path d="M0-60 42-8H0z" fill="#ff7d86"/><path d="M0 60-42-8H0z" fill="#b81f33"/><path d="m-10 84 20 10v-12l-20 12zM-8 114l20 10v-12l-20 12z" fill="#ffc857"/></g>`;
const nia = (x: number, y: number, s = 1, up = 0) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 84v40M14 84v40" stroke="#6b3f26" stroke-width="13" stroke-linecap="round"/><path d="M-28 126h16M8 126h16" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M-30 20Q-4 8 22 20l14 70h-80z" fill="#2563EB"/><path d="M8 14q10 2 14 6l14 70H14z" fill="#1D4ED8"/><path d="M-28 30-52 62" stroke="#6b3f26" stroke-width="12" stroke-linecap="round"/><path d="${up ? "M20 30 50-8" : "M20 30 46 60"}" stroke="#6b3f26" stroke-width="12" stroke-linecap="round"/><circle cx="-36" cy="-48" r="19" fill="#20130d"/><circle cx="28" cy="-48" r="19" fill="#20130d"/><circle cx="-4" cy="-20" r="36" fill="#20130d"/><circle cx="-4" cy="-14" r="32" fill="#7d4a2d"/><path d="M-36-22q32-28 64 0-6-28-32-28t-32 28z" fill="#20130d"/><circle cx="-15" cy="-12" r="4" fill="#20130d"/><circle cx="9" cy="-12" r="4" fill="#20130d"/><path d="M-14 1q11 11 22 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`;
export const ROOM = '<path fill="#12567d" d="M0 0h640v360H0z"/><path fill="#0d3d5c" d="M0 290h640v70H0z"/>';
const win = '<rect x="440" y="40" width="140" height="120" rx="8" fill="#8fdcff"/><path d="M510 40v120M440 100h140" stroke="#fff" stroke-width="7"/>';
const sky =
  '<path fill="#37b6f0" d="M0 0h640v360H0z"/><circle cx="90" cy="70" r="38" fill="#ffd75e"/><path d="M400 88q8-30 40-24 16-28 48-10 34-4 32 34z" fill="#fff" opacity=".85"/><path d="M0 290q160-60 340-16t300-18v104H0z" fill="#1fa877"/><path d="M0 326q200-44 640-4v38H0z" fill="#178a61"/>';
export const coinsRow = (n: number, x: number, y: number, gap = 44, r = 16) => Array.from({ length: n }, (_, i) => coin(x + i * gap, y, r)).join("");

const CO: Record<number, [string, string, number]> = { 1: ["#d98a4b", "#8f4f22", 25], 5: ["#c9d2dc", "#7e8a97", 29], 10: ["#dfe6ee", "#8a96a3", 23] };
export const centArt = (v: number, x: number, y: number, s = 1) => {
  const [a, b, r] = CO[v];
  return `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="3" r="${r}" fill="${b}"/><circle r="${r}" fill="${a}"/><circle r="${r - 4}" fill="none" stroke="${b}" stroke-width="2"/><text y="${r * 0.32}" font-size="${r * 0.85}" font-weight="800" text-anchor="middle" fill="#04101a">${v}¢</text></g>`;
};
export const COIN_NAME: Record<number, string> = { 1: "penny", 5: "nickel", 10: "dime" };
const leo = (x: number, y: number, s: number, up = 0) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 84v40M14 84v40" stroke="#223a6b" stroke-width="20" stroke-linecap="round"/><path d="M-26 130h20M8 130h20" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M-34 24Q0 8 34 24l4 72h-76z" fill="#f2384a"/><path d="M12 14q16 3 22 10l4 72H20z" fill="#b81f33"/><path d="M-32 32-50 70" stroke="#f2384a" stroke-width="16" stroke-linecap="round"/><path d="${up ? "M32 32 60 -6" : "M32 32 50 70"}" stroke="#f2384a" stroke-width="16" stroke-linecap="round"/><circle cx="${up ? 63 : 53}" cy="${up ? -12 : 78}" r="8" fill="#f0c3a0"/><circle cx="-53" cy="78" r="8" fill="#f0c3a0"/><circle cy="-16" r="34" fill="#f0c3a0"/><path d="M-36-16q-4-40 36-40t36 40q-6-18-18-20-16 10-36 6-14 2-18 14z" fill="#a3501f"/><circle cx="-12" cy="-12" r="4" fill="#17100c"/><circle cx="12" cy="-12" r="4" fill="#17100c"/><path d="M-11 2q11 11 22 0" fill="none" stroke="#17100c" stroke-width="4" stroke-linecap="round"/></g>`;
const seeds = (x: number, y: number, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect width="120" height="160" rx="10" fill="#fff"/><path d="M0 10q0-10 10-10h100q10 0 10 10v24H0z" fill="#1fa877"/><path d="M60 132V92" stroke="#1fa877" stroke-width="8"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<ellipse cx="60" cy="52" rx="9" ry="18" fill="#ffc857" transform="rotate(${a} 60 72)"/>`).join("")}<circle cx="60" cy="72" r="15" fill="#6b3f26"/><text x="60" y="154" font-size="24" font-weight="800" text-anchor="middle" fill="#04101a">16¢</text></g>`;
const sunf = (x: number, y: number, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 150V20" stroke="#0f6b47" stroke-width="12" stroke-linecap="round"/><path d="M0 110q-46-8-50-40 44-2 50 40zM0 90q46-8 50-40-44-2-50 40z" fill="#178a61"/>${Array.from({ length: 12 }, (_, i) => `<ellipse cy="-42" rx="14" ry="30" fill="#ffc857" transform="rotate(${i * 30})"/>`).join("")}<circle r="28" fill="#6b3f26"/></g>`;
const garden = '<path fill="#37b6f0" d="M0 0h640v360H0z"/><circle cx="560" cy="66" r="36" fill="#ffd75e"/><path d="M0 268q160-40 320-8t320-14v114H0z" fill="#1fa877"/>';
const shop = '<path fill="#12567d" d="M0 0h640v360H0z"/><path fill="#8a5a36" d="M0 290h640v70H0z"/>';
const txt = (t: string, x: number, y: number, size = 30) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="800" text-anchor="middle" fill="#fff">${t}</text>`;

const STORY_KITE: [string, string][] = [
  ["Nia helps at home. Every week, she gets 4 coins.", ROOM + win + nia(220, 160, 1.25) + [350, 390, 430, 470].map((x) => coin(x, 262, 17)).join("") + '<path d="M320 284h180" stroke="#8a5a36" stroke-width="12" stroke-linecap="round"/>'],
  ["Nia sees a red kite. It costs 6 coins. Nia has only 4.", ROOM + '<rect x="330" y="40" width="250" height="230" rx="10" fill="#8fdcff" stroke="#fff" stroke-width="8"/><path d="M320 40h270l-14 34H334z" fill="#ffc857"/>' + kiteArt(430, 140, 0.85) + '<rect x="486" y="188" width="78" height="54" rx="8" fill="#fff"/><text x="512" y="227" font-size="34" font-weight="800" text-anchor="middle" fill="#04101a">6</text>' + coin(544, 215, 11) + nia(190, 160, 1.25, 1)],
  ["Grandma says, “Stack some first, then spend.” Nia puts 2 coins in her Stack jar. She has 2 coins left to use.", ROOM + win + jarArt(330, 120, 2, "#10B981", 1.4) + coin(530, 268, 17) + coin(572, 268, 17) + '<path d="M310 294h300" stroke="#8a5a36" stroke-width="12" stroke-linecap="round"/>' + nia(190, 160, 1.25)],
  ["Nia stacks 2 coins every week. Count with her: 2, 4, 6!", ROOM + jarArt(50, 90, 2, "#10B981", 1.45) + jarArt(247, 90, 4, "#10B981", 1.45) + jarArt(444, 90, 6, "#10B981", 1.45) + ["Week 1", "Week 2", "Week 3"].map((t, i) => txt(t, 122 + i * 197, 328, 28)).join("")],
  ["Nia buys the red kite. She stacked first, and it was worth the wait!", sky + '<path d="M262 178Q360 190 450 150" fill="none" stroke="#fff" stroke-width="3"/>' + kiteArt(470, 110, 0.95) + nia(200, 188, 1.2, 1)],
];

const STORY_COINS: [string, string][] = [
  ["Leo wants to grow a sunflower. The seeds cost 16 cents.", garden + leo(190, 166, 1.2, 1) + seeds(390, 96, 1.15)],
  ["Leo looks at his coins. A penny is 1 cent. A nickel is 5 cents. A dime is 10 cents.", shop + centArt(1, 130, 130, 2.4) + centArt(5, 320, 130, 2.4) + centArt(10, 510, 130, 2.4) + ["penny", "nickel", "dime"].map((t, i) => txt(t, 130 + i * 190, 245, 32)).join("")],
  ["Look! The nickel is bigger. But the dime is worth more! Size doesn’t tell you what a coin is worth.", shop + centArt(5, 200, 130, 3) + centArt(10, 440, 130, 3) + txt("5 cents", 200, 262) + txt("10 cents", 440, 262)],
  ["Leo pays with a dime, a nickel and a penny. 10 and 5 and 1 make 16!", shop + leo(130, 170, 1.2) + centArt(10, 290, 130, 1.7) + centArt(5, 390, 130, 1.7) + centArt(1, 490, 130, 1.7) + txt("16 cents", 390, 240, 40)],
  ["The next shopper pays with a card. People use coins, bills and cards to pay. Leo plants his seeds, and look what grows!", garden + leo(180, 166, 1.2, 1) + sunf(400, 120, 1.15) + sunf(530, 170, 0.8)],
];

/** Need or want? pictures: [name, is a need, feedback, drawing] */
export const THINGS: [string, boolean, string, string][] = [
  ["an apple", true, "Yes! Food is a need. Our bodies need it.", '<path d="M100 66q-44-26-62 10t22 84q18 22 40 8 22 14 40-8 40-48 22-84t-62-10z" fill="#f2384a"/><path d="M122 168q28-22 40-60-6 64-40 60z" fill="#b81f33"/><path d="M100 66q-2-24 12-36" stroke="#6b3f26" stroke-width="8" fill="none"/><path d="M110 46q26-22 46-6-22 22-46 6z" fill="#33c27f"/>'],
  ["a red kite", false, "Right! A kite is fun. It’s a want.", kiteArt(100, 86, 1.1)],
  ["a warm coat", true, "Yes! A coat keeps us warm and healthy. It’s a need.", '<path d="M66 36h68l40 44-24 22-12-12v82H62V90l-12 12-24-22z" fill="#2fa9e0"/><path d="M100 36h34l40 44-24 22-12-12v82h-38z" fill="#1b7fb0"/><path d="M76 34q24 26 48 0" fill="none" stroke="#fff" stroke-width="10"/><path d="M100 62v106" stroke="#fff" stroke-width="4"/><circle cx="90" cy="90" r="5" fill="#ffc857"/><circle cx="90" cy="122" r="5" fill="#ffc857"/>'],
  ["an ice pop", false, "Right! It’s a yummy treat, and a want.", '<rect x="92" y="140" width="16" height="46" rx="8" fill="#d9a066"/><rect x="60" y="24" width="80" height="124" rx="38" fill="#ff7d86"/><path d="M60 88h80v22q0 38-40 38t-40-38z" fill="#ffc857"/><path d="M78 56v56M100 50v66" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/>'],
  ["water to drink", true, "Yes! We all need water every day.", '<path d="M48 34h104l-14 140H62z" fill="#e8f7ff" fill-opacity=".3" stroke="#fff" stroke-width="6"/><path d="M56 78q22-12 44 0t44 0l-9 90H65z" fill="#2fa9e0"/><path d="M74 96l4 50" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>'],
  ["a new toy robot", false, "Right! Toys are fun to have. They’re wants.", '<path d="M100 20v22" stroke="#fff" stroke-width="5"/><circle cx="100" cy="18" r="8" fill="#ffc857"/><rect x="62" y="40" width="76" height="54" rx="12" fill="#60a5fa"/><circle cx="84" cy="66" r="9" fill="#04101a"/><circle cx="116" cy="66" r="9" fill="#04101a"/><rect x="54" y="100" width="92" height="62" rx="12" fill="#2563EB"/><rect x="78" y="114" width="44" height="24" rx="5" fill="#10B981"/><path d="M46 106v40M154 106v40M78 164v20M122 164v20" stroke="#60a5fa" stroke-width="13" stroke-linecap="round"/>'],
];

/** Name the coin: which coins are shown. */
export const COIN_Q: number[][] = [[10], [1], [5], [10, 1], [5, 5]];
export const COIN_OPTS: Record<number, number[]> = { 1: [1, 5, 10], 5: [10, 5, 1], 10: [5, 10, 1], 11: [11, 15, 2] };
/** Pay for it: [thing, price in cents] */
export const PAY_Q: [string, number][] = [["an eraser", 7], ["a marble", 12], ["sunflower seeds", 16]];

/** Account lab: three made-up accounts. */
export const ACCOUNTS = [
  { n: "Account A", d: "A big bank", f: 5, w: 300, a: 0, r: 0, ft: "$5, or $0 if you keep $300" },
  { n: "Account B", d: "An online bank", f: 0, w: 0, a: 3, r: 2, ft: "$0" },
  { n: "Account C", d: "A credit union", f: 1, w: 1e9, a: 1, r: 1, ft: "$1" },
];
export const acctNet = (a: (typeof ACCOUNTS)[number], bal: number, atm: number) => (bal * a.r) / 100 - (bal >= a.w ? 0 : a.f * 12) - atm * 12 * a.a;

const SF = "Stack First";

export const K8_LESSONS: K8Lesson[] = [
  {
    id: "k2-kite", band: "k-2", n: 0, title: "Nia and the red kite", about: "Needs, wants and stacking first", mins: "30 minutes", story: STORY_KITE,
    steps: [
      { label: "Goals", k: "goals" },
      { label: "Story", k: "story" },
      { label: "Watch", k: "video", q: "Pause and talk: What is one need you had today? What is one want?" },
      { label: "Need or want?", k: "sort" },
      { label: "Fill the jar", k: "jars" },
      { label: "What would you do?", k: "decide", s: "Nia has 4 coins in her Stack jar. The kite costs 6. At the store, she sees a shiny sticker for 2 coins.", o: [["Use 2 Stack coins for the sticker", 0, "The sticker is fun! But now she has only 2 Stack coins, and the kite is farther away."], ["Keep stacking for the kite", 1, "Next week she adds 2 more coins. 4 and 2 make 6. She can get the kite!"]] },
      { label: "Show what you know", k: "check", q: [["Which one is a need?", ["Water", "A toy robot", "A kite"], 0, "Our bodies need water."], ["What did Nia do first with her coins?", ["She spent them all", "She stacked some", "She lost them"], 1, "Nia stacked 2 coins first, every week."], ["Nia has 4 coins. She stacks 2. How many are left?", ["1", "2", "4"], 1, "4 take away 2 is 2."]] },
      { label: "Act it out", k: "team", h: "Open a class store", s: "Work in a team of 3 or 4. One person is the storekeeper. The others are shoppers with 4 counters each.", o: ["Storekeeper: pick 3 classroom things to sell. Give each one a price from 1 to 6 counters.", "Shoppers: put 2 counters in your Stack cup first.", "Shoppers: shop with the counters you have left.", "Everyone: tell your team what you are stacking for."], a: "4 counters take away 2 in the Stack cup leaves 2 to spend." },
      { label: "Draw your goal", k: "draw", h: "Draw what you want to stack for", p: "It can be big or small. Then tell a friend how you will stack first." },
    ],
    guide: {
      goal: ["Tell a need from a want", "Put some money aside before spending", "Count by twos to reach a goal"],
      time: [["4 min", "Read the story aloud. Stop at the kite and ask, “What should Nia do?”"], ["2 min", "Play the student video. Count the coins together."], ["6 min", "Sort needs and wants together. Both hands up for a need, touch your desk for a want."], ["8 min", "Fill the jar. Let students vote on where each coin goes."], ["5 min", "Talk about Nia’s sticker choice, then ask the three questions out loud."], ["5 min", "Draw a goal, on screen or on paper."], ["Extra", "Bonus: open a class store, about 10 minutes."]],
      ask: ["What is something you waited for? How did it feel?", "Can something be a need for one person and a want for another?"],
      need: ["One screen for the class, or tablets in pairs", "Two cups and 12 counters for each pair (optional)"],
      help: ["Have students point or hold up a card instead of speaking.", "For more challenge, change the kite’s price to 10 coins and count the weeks."],
      look: "The student can name one need and one want, and puts at least one coin in the Stack jar before spending.",
      home: "Ask your child to teach you Nia’s trick. Then find a jar at home and stack a few coins first.",
      std: [["Saving 4-1", "Saving means waiting to spend so you can buy something later."], ["Saving 4-2", "A savings plan sets money aside for a goal."], ["Spending 4-3", "Spending on one thing means giving up another."]],
    },
    test: {
      q: [["Which one is a need?", ["Food", "A toy", "A kite"], 0], ["Which one is a want?", ["Water", "A game", "A coat"], 1], ["What does “stack” mean?", ["Throw away", "Give up", "Save some"], 2], ["You have 4 coins and stack 2. How many are left?", ["1", "2", "4"], 1], ["A kite costs 6 coins. You have 4. How many more?", ["2", "4", "6"], 0]],
      h: ["I wait before I buy something.", "I know what a need is.", "I can save for something I want."],
    },
  },
  {
    id: "k2-coins", band: "k-2", n: 1, title: "Leo and the sunflower seeds", about: "Coins and what they’re worth", mins: "30 minutes", story: STORY_COINS,
    steps: [
      { label: "Goals", k: "goals" },
      { label: "Story", k: "story" },
      { label: "Watch", k: "video", q: "Pause and talk: Which is worth more, the big nickel or the small dime?" },
      { label: "Name the coin", k: "coins" },
      { label: "Pay for it", k: "pay" },
      { label: "What would you do?", k: "decide", s: "Leo has one small dime. His friend Mia has one big nickel. “Let’s trade,” she says. “Mine is bigger!”", o: [["Trade the dime for the big nickel", 0, "Leo gave away 10 cents and got 5 cents. The nickel is bigger, but it’s worth less."], ["Ask for 2 nickels, or keep the dime", 1, "2 nickels make 10 cents, the same as a dime. That trade is fair for both friends."]] },
      { label: "Show what you know", k: "check", q: [["Which coin is worth the most?", ["A penny", "A dime", "A nickel"], 1, "A dime is 10 cents."], ["A dime and a penny make…", ["11 cents", "15 cents", "2 cents"], 0, "10 and 1 make 11."], ["Gum costs 5 cents. Which coin pays for it?", ["A dime", "A penny", "A nickel"], 2, "A nickel is 5 cents."]] },
      { label: "Act it out", k: "team", h: "Open a coin store", s: "Work with a partner. Use play coins, or cut out paper ones.", o: ["Pick 3 classroom things. Give each one a price from 1 to 20 cents.", "Take turns being the shopper and the storekeeper.", "Shopper: count your coins out loud, starting with the biggest value.", "Storekeeper: check the count. Is it just right?"], a: "For a 12 cent toy, start at the dime: 10, then 11, 12. That’s a dime and 2 pennies." },
      { label: "Draw it", k: "draw", h: "Draw something you’d sell for 10 cents", p: "Then show a friend which coins could pay for it." },
    ],
    guide: {
      goal: ["Name a penny, a nickel and a dime", "Count coins to pay up to 20 cents", "Tell why a bigger coin isn’t always worth more"],
      time: [["4 min", "Read the story aloud. Stop at the two coins and ask, “Which one is worth more?”"], ["2 min", "Play the student video. Count to 16 together."], ["5 min", "Name each coin. Students hold up 1, 5 or 10 fingers."], ["9 min", "Pay for it. Let the class choose the coins, then count out loud."], ["5 min", "Talk about Leo’s trade, then ask the three questions out loud."], ["5 min", "Draw something to sell for 10 cents, on screen or on paper."], ["Extra", "Bonus: open a coin store, about 10 minutes."]],
      ask: ["How do grown-ups pay at the store? What have you seen?", "Why might someone think a nickel is worth more than a dime?"],
      need: ["One screen for the class, or tablets in pairs", "A dime, a nickel and 10 pennies for each pair, real or paper"],
      help: ["Put a 10-dot card beside the dime and a 5-dot card beside the nickel.", "For more challenge, pay 18 cents with the fewest coins. (A dime, a nickel and 3 pennies.)"],
      look: "The student names all three coins, and starts with the dime when counting out a price like 12 cents.",
      home: "Ask your child to teach you the difference between a nickel and a dime. Then count a few coins together.",
      std: [["Spending 4-6", "People can pay with cash, checks, debit cards and credit cards."], ["Spending 4-4", "What you give up and what you get can differ from person to person."]],
    },
    test: {
      q: [["How much is a dime?", ["10 cents", "5 cents", "1 cent"], 0], ["How much is a nickel?", ["5 cents", "10 cents", "1 cent"], 0], ["Which is worth more?", ["One nickel", "One penny", "One dime"], 2], ["A dime and a nickel make…", ["6 cents", "11 cents", "15 cents"], 2], ["What can people use to pay at a store?", ["Leaves", "Coins, bills or a card", "Crayons"], 1]],
      h: ["I can name coins.", "I count my money before I pay.", "I ask for help if a trade seems unfair."],
    },
  },
  {
    id: "g35-plan", band: "3-5", n: 0, title: "Make a plan for your money", about: "Build a weekly budget for a goal", mins: "45 minutes",
    steps: [
      { label: "Goals", k: "goals" },
      { label: "Watch", k: "video", q: "Pause and talk: What happens to the skateboard if Marcus stacks less each week?" },
      { label: "The goal", k: "read", h: "Marcus wants a skateboard", p: ["Marcus walks his neighbors’ dogs after school with his older sister. He earns $16 a week.", "The skateboard he wants costs $48. Every week, he also needs $4 for his bus fare and school supplies.", "Last month Marcus spent his money as soon as he got it. He had fun, but he has $0 for the skateboard. This month he’s making a plan."], q: "How long do you think it will take him to save $48? Make a guess before you go on." },
      { label: "Money words", k: "learn", h: "Words that help you plan", words: [["Income", "Money you get, like the $16 Marcus earns."], ["Budget", "A plan for your income. It tells every dollar where to go."], ["Need", "Something you must have, like bus fare to get to school."], ["Want", "Something nice to have, like snacks or games."], ["Savings goal", "What you’re saving for, and how much it costs."]], note: `${SF} means you put money toward your goal before you spend. Stack half (50%), then use one quarter (25%) for needs and one quarter (25%) for wants.` },
      { label: "Build the plan", k: "plan" },
      { label: "What would you do?", k: "decide", s: "Marcus uses Stack First, so after 3 weeks he has stacked $24. His cousin invites him to the arcade. It costs $10, and he has $4 of want money this week.", o: [["Take $10 out of the stack", 0, "His stack drops to $14. Now the skateboard is 5 weeks away, not 3."], ["Bring the $4 of want money and play fewer games", 1, "He has fun and his stack stays at $24. The skateboard is still 3 weeks away."], ["Borrow $10 from his cousin", 0, "Next week, $10 of his $16 is already gone before he gets it."]] },
      { label: "Check", k: "check", q: [["Ava earns $20. With Stack First, how much does she stack?", ["$5", "$10", "$20"], 1, "Half of $20 is $10."], ["Your goal costs $30. You stack $6 a week. How many weeks will it take?", ["5 weeks", "6 weeks", "24 weeks"], 0, "$30 ÷ $6 = 5 weeks."], ["Which one is a need?", ["Bus fare to get to school", "A new video game", "Candy"], 0, "You must get to school. The others are wants."]] },
      { label: "Team task", k: "team", h: "Run a snack stand", s: "Your team will sell 20 cups of lemonade for $1.50 each. Supplies cost $12.", o: ["Find how much money you’ll take in.", "Subtract the $12 for supplies. What’s left is your profit.", "Use Stack First on the profit. How much do you stack?", "Teach it: explain your plan to a younger student in one minute."], a: "20 × $1.50 = $30. Then $30 − $12 = $18 profit. Stack half, which is $9.", roles: [["Money counter", "Adds up what you take in and spend."], ["Planner", "Makes sure half goes to the stack."], ["Checker", "Checks the math a second way."], ["Teacher", "Explains the plan in one minute."]] },
      { label: "My money move", k: "move", q: "What are you saving for? How much does it cost, and how much could you stack each week?" },
    ],
    guide: {
      goal: ["Explain income, budget, need and want", "Build a weekly plan that adds up to income", "Work out how many weeks a goal takes"],
      time: [["2 min", "Play the student video to open the lesson."], ["4 min", "Read Marcus’s story. Write class guesses on the board."], ["5 min", "Go over the money words. Ask for an example of each."], ["12 min", "Build the plan in pairs. Compare two plans as a class."], ["5 min", "Vote on the arcade choice, then talk about the trade-off."], ["5 min", "Students answer the check questions on their own."], ["9 min", "Teams plan the snack stand and practice teaching it."], ["3 min", "Students write one money move."]],
      ask: ["What did Marcus give up to reach his goal sooner?", "What if his needs cost $8 a week instead of $4?"],
      need: ["A device for each pair", "Paper for the snack stand math"],
      help: ["Offer play money or counters for the $16.", "Give sentence starters: “I stacked ___ because ___.”", "For more challenge, raise the skateboard to $60 and plan again."],
      look: "The student’s plan adds up to $16, covers the $4 of needs, and the number of weeks matches the amount stacked.",
      home: "Ask your child to show you a plan for $16. Talk about one thing your family saves for.",
      std: [["Saving 4-2", "A savings plan sets money aside for a goal."], ["Spending 4-3", "Spending on one thing means giving up another."], ["Spending 4-5", "Price, friends and ads affect what people buy."], ["Earning Income 4-4", "People can earn by running a business."]],
    },
    test: {
      q: [["What is income?", ["Money you get", "Money you owe", "Money you lose"], 0], ["What does a budget do?", ["Makes prices go down", "Gives every dollar a job", "Prints money"], 1], ["Which is a need?", ["A video game", "Candy", "Bus fare to school"], 2], ["With Stack First, what part of your money do you stack?", ["Half", "One quarter", "All of it"], 0], ["You earn $12 and stack half. How much is that?", ["$3", "$6", "$12"], 1], ["Your goal costs $40. You stack $8 a week. How many weeks?", ["4", "5", "8"], 1], ["You pick the arcade, so you can’t buy a book. The book is…", ["what you gave up", "your income", "a need"], 0], ["You take in $20 and supplies cost $8. What’s your profit?", ["$8", "$12", "$28"], 1], ["Why save before you spend?", ["So prices drop", "You don’t need to", "So the money is there for your goal"], 2], ["An ad says “Everyone has one!” It wants you to…", ["buy without thinking", "save more", "read a book"], 0]],
      h: ["I make a plan before I spend.", "I set money aside for a goal.", "I can wait for something I want.", "I compare prices before I buy.", "I feel sure about my money choices."],
    },
  },
  {
    id: "g35-business", band: "3-5", n: 1, title: "Kai starts a plant stand", about: "Ways kids can earn", mins: "45 minutes",
    steps: [
      { label: "Goals", k: "goals" },
      { label: "Watch", k: "video", q: "Pause and talk: Why isn’t the $40 that Kai takes in all his to keep?" },
      { label: "The idea", k: "read", h: "Kai has a green thumb", p: ["Kai loves growing herbs. His neighbors keep asking for them, and that gives him an idea: a plant stand on Saturdays, with his uncle’s help.", "His aunt gave him $20 for his birthday. A gift like that is income, too, even though he didn’t work for it. He uses $16 of it to buy supplies for 8 pots, at $2 each.", "Kai’s goal is a used guitar that costs $60."], q: "What price would you put on each pot? Make a guess before you run the stand." },
      { label: "Money words", k: "learn", h: "Words every business owner knows", words: [["Entrepreneur", "A person who starts a business."], ["Expenses", "What a business spends, like $2 for each pot and its soil."], ["Revenue", "All the money a business takes in."], ["Profit", "What’s left after expenses. Revenue minus expenses."], ["Skill", "Something you learn to do well. New skills can help you earn more."]], note: `${SF} works for business money, too. When Kai makes a profit, he stacks half for his guitar, then uses a quarter for needs and a quarter for wants.` },
      { label: "Run the stand", k: "biz" },
      { label: "What would you do?", k: "decide", s: "A garden center has a Saturday class on growing herbs from seed, at no cost. It would cut Kai’s cost from $2 a pot to $1. But if he goes, he can’t run his stand that day, and he’d miss $24 of profit.", o: [["Skip the class and sell", 0, "He makes $24 today. But every pot will keep costing $2, so he gives up $8 a week in savings on 8 pots."], ["Raise the price to $9 a pot instead", 0, "At $9, nobody buys. A higher price only helps if people still want to pay it."], ["Take the class", 1, "He gives up $24 once, then saves $8 every week on 8 pots. After 3 weeks he has made it back, and the skill is his to keep."]] },
      { label: "Check", k: "check", q: [["Kai takes in $40 and spends $16. What is his profit?", ["$56", "$24", "$16"], 1, "$40 − $16 = $24."], ["Kai’s aunt gives him $20 for his birthday. That money is…", ["an expense", "a loan", "income from a gift"], 2, "Income can come from gifts, work or a business."], ["What could help Kai earn more over time?", ["Learning a new skill", "Spending his profit right away", "Never changing anything"], 0, "New knowledge, skills and experience can raise what you earn."]] },
      { label: "Team task", k: "team", h: "Plan a business kids can run", s: "Choose something your team could make or do with an adult’s OK, like washing cars, making cards or helping with yards.", o: ["Name the business and the skill it uses.", "List what you need to buy and what it costs.", "Pick a price and guess how many people will buy.", "Find your profit, then use Stack First on it.", "Teach it: explain your plan to a younger student in one minute."], a: "Example: wash 5 cars at $6 each to take in $30. Soap and sponges cost $5. Profit is $25. Stack half, which is $12.50.", roles: [["Idea maker", "Names the business and the skill."], ["Buyer", "Lists supplies and what they cost."], ["Money counter", "Finds revenue and profit."], ["Teacher", "Explains the plan in one minute."]] },
      { label: "My money move", k: "move", q: "What skill could you turn into a small business? What’s one thing you’d need to learn first, and which adult would you ask?" },
    ],
    guide: {
      goal: ["Explain revenue, expenses and profit", "Choose a price and find the profit", "Tell how a new skill can raise what someone earns"],
      time: [["2 min", "Play the student video to open the lesson."], ["4 min", "Read Kai’s story. Collect price guesses on the board."], ["5 min", "Go over the money words with one example, like a lemonade stand."], ["12 min", "Run the stand in pairs. Change the price first, then the number of pots."], ["5 min", "Vote on the Saturday class, then count the weeks it takes to make back $24."], ["5 min", "Students answer the check questions on their own."], ["9 min", "Teams plan a business and practice teaching it."], ["3 min", "Students write one money move."]],
      ask: ["Why doesn’t the highest price always make the most profit?", "What are some good things, and some hard things, about getting an allowance?", "Which skills do people in our community get paid for?"],
      need: ["A device for each pair", "Paper for the team plan", "8 counters for each pair, to act as pots (optional)"],
      help: ["Use 8 counters for pots and move the sold ones to one side.", "Give sentence starters: “We take in ___. We spend ___. Our profit is ___.”", "For more challenge, find two prices that make the same $24 profit. ($5 with 8 pots, and $6 with 6 pots.)"],
      look: "The student subtracts expenses before calling it profit, and can name one skill that could help someone earn more.",
      home: "Ask your child to explain profit using Kai’s plant stand. Talk about a skill someone in your family is proud of.",
      std: [["Earning Income 4-2", "New knowledge, skills and experience can help people earn more."], ["Earning Income 4-4", "People can earn income by starting or owning a business."], ["Earning Income 4-6", "Income can also come from gifts or an allowance."], ["Spending 4-3", "Using time or money for one thing means giving up another."]],
    },
    test: {
      q: [["What is an entrepreneur?", ["Someone who starts a business", "Someone who lends books", "A kind of bank"], 0], ["What is profit?", ["All the money you take in", "What’s left after expenses", "The price of one item"], 1], ["You take in $30 and spend $12. Profit?", ["$12", "$18", "$42"], 1], ["You sell 6 bracelets at $4 each. Revenue?", ["$10", "$20", "$24"], 2], ["Which is an expense for a lemonade stand?", ["Coins from customers", "Lemons", "A thank-you"], 1], ["Birthday money from a relative is…", ["profit", "an expense", "income from a gift"], 2], ["What can help you earn more over time?", ["Learning new skills", "Hiding your money", "Waiting for luck"], 0], ["If the price goes way up, usually…", ["more people buy", "fewer people buy", "nothing changes"], 1], ["You skip practice to run your stand. Practice is…", ["your revenue", "a tax", "what you gave up"], 2], ["Profit is $20. With Stack First, how much do you stack?", ["$5", "$10", "$20"], 1]],
      h: ["I can name something I’m good at.", "I think about costs before I buy.", "I practice to get better at a skill.", "I set money aside when I earn it.", "I ask an adult before I sell something."],
    },
  },
  {
    id: "g68-invest", band: "6-8", n: 0, title: "Save it or invest it?", about: "Compare a jar, savings and investing", mins: "60 minutes",
    steps: [
      { label: "Goals", k: "goals" },
      { label: "The question", k: "read", h: "Same $20, very different endings", p: ["Jordan, Sam and Lee each stack $20 a month. Jordan keeps it in a jar. Sam puts it in a savings account. Lee invests it in an index fund with help from a parent.", "They all keep going for 25 years and put in the same $6,000.", "One of them ends up with more than four times what they put in. But that person also took the most risk."], q: "Who do you think it is, and why? Talk with a partner." },
      { label: "Watch", k: "video", q: "Pause and talk: Why did the second year earn $11 instead of $10?" },
      { label: "Big ideas", k: "learn", h: "Five ideas behind growing money", words: [["Interest", "Money a bank or credit union pays you for keeping savings there."], ["Compound growth", "You earn on your money, and then you earn on your earnings too. Time makes it stronger."], ["Index fund", "One investment that holds small pieces of many companies."], ["Risk", "Investments can lose value. Savings accounts don’t drop when the market does, and federal insurance covers up to $250,000 per depositor at each insured bank or credit union."], ["Time", "Money you need soon belongs in savings. Money you won’t touch for years has time to recover from drops."]], note: `${SF} means 50% to saving and investing, 25% to needs and 25% to wants. Many adults use the 50/30/20 rule, which saves 20%. Until you’re an adult, a parent or guardian has to open and manage an investing account for you.` },
      { label: "Growth lab", k: "grow" },
      { label: "What would you do?", k: "decide", s: "Jordan has stacked $240. The class trip costs $90 and is 3 months away. Jordan won’t need the rest until after high school.", o: [["Invest all $240 to grow it faster", 0, "Three months is short. If the market drops 30%, $240 becomes $168, and Jordan may have to sell at a loss to pay for the trip."], ["Keep all $240 in a jar", 0, "It won’t drop in value on paper, but it earns nothing, buys less as prices rise, and could be lost or stolen."], ["Keep $90 in savings, and invest the other $150 with a parent’s help", 1, "The trip money is safe, and the rest has years to grow and recover from drops."]] },
      { label: "Check", k: "check", q: [["What makes compound growth so strong?", ["You earn on your past earnings too", "Banks add a yearly bonus", "Prices never go down"], 0, "Earnings build on earlier earnings."], ["You need money in 5 months. Where should it go?", ["An insured savings account", "An index fund", "One company’s stock"], 0, "Money you need soon should stay safe."], ["$100 grows 10% a year. What is it worth after 2 years?", ["$110", "$120", "$121"], 2, "Year 1: $110. Year 2: $110 + $11 = $121."]], lv: {
        starter: [["Interest on savings is…", ["Money the bank pays you", "A fee you pay", "A kind of tax"], 0, "Banks pay you for keeping savings there."], ["$100 grows 10% in one year. What is it worth?", ["$101", "$110", "$200"], 1, "10% of $100 is $10, so you have $110."], ["You need your money next month. Where is it safest?", ["An insured savings account", "Stocks", "A lottery ticket"], 0, "Money you need soon should stay safe."]],
        master: [["$200 grows 10% a year. What is it worth after 3 years?", ["$260", "$266.20", "$300"], 1, "$200 → $220 → $242 → $266.20. Each year earns on the last."], ["About how long does money take to double at 10% a year?", ["About 5 years", "About 7 years", "About 10 years"], 1, "72 ÷ 10 is about 7 years."], ["An investment worth $240 drops 30%. What is left?", ["$168", "$210", "$72"], 0, "30% of $240 is $72, and $240 − $72 = $168."]],
      } },
      { label: "Teach it back", k: "team", h: "Explain compounding to a fifth grader", s: "Your team has 12 minutes to build a one-minute lesson for a younger student. No big words without a simple example.", o: ["Researcher: pick a starting amount and find its value after 1, 2 and 3 years at 10%.", "Artist: draw the growth as bars or stacks.", "Skeptic: add one honest sentence about risk.", "Presenter: teach it to another team in one minute."], a: "Using $50: $55 after year 1, $60.50 after year 2 and $66.55 after year 3. The yearly gain grows from $5 to $5.50 to $6.05.", roles: [["Researcher", "Finds the value after 1, 2 and 3 years."], ["Artist", "Draws the growth as bars or stacks."], ["Skeptic", "Adds one honest sentence about risk."], ["Presenter", "Teaches it in one minute."]] },
      { label: "My money move", k: "move", q: "Pick one goal you need money for soon and one that’s years away. Where would you keep the money for each, and why?" },
    ],
    guide: {
      goal: ["Explain compound growth with numbers", "Compare a jar, savings and investing over time", "Match a goal’s timeline to the right place for the money"],
      time: [["5 min", "Read the question. Partners predict who ends up with the most."], ["2 min", "Play the student video and check the predictions."], ["7 min", "Go over the big ideas. Act out earning on earnings with 10%."], ["15 min", "Growth lab. Change one slider at a time, then turn on the market drop."], ["6 min", "Debate Jordan’s choice before showing results."], ["6 min", "Students answer the check questions on their own."], ["15 min", "Teams build their lesson and teach it."], ["4 min", "Students write one money move."]],
      ask: ["Which mattered more in the lab: the amount or the years?", "Why might someone choose savings even though it grows less?", "Not everyone can stack 50%. What would a good first step look like?"],
      need: ["A device for each student or pair", "Paper and markers for the teach-back"],
      help: ["Work year by year with $100 before opening the lab.", "Let students explain with a drawing or in their home language first.", "For more challenge, find how long it takes $100 to double at 10%. (Just over 7 years.)"],
      look: "The student keeps short-term money in savings, and can say that investments may lose value.",
      home: "Ask your student to explain compound growth using $100. Talk about one goal that’s soon and one that’s far away.",
      std: [["Saving 8-4 and 8-5", "Interest is paid on the balance, and compound interest is paid on earlier interest too."], ["Saving 8-6", "Many deposits are federally insured up to set limits."], ["Investing 8-6", "Different investments carry different risk."], ["Investing 8-7", "Compounding builds the most for people who invest regularly over a long time."]],
    },
    test: {
      q: [["What is interest on savings?", ["Money the bank pays you", "A fee you pay to save", "A tax"], 0], ["Compound growth means you earn on…", ["only your first deposit", "your money and your past earnings", "your debts"], 1], ["$100 at 10% a year is worth how much after 2 years?", ["$110", "$120", "$121"], 2], ["An index fund holds…", ["small pieces of many companies", "one company", "cash only"], 0], ["Which can lose value when the market falls?", ["An insured savings account", "An index fund", "Neither"], 1], ["You need money in 3 months. Where should it go?", ["An index fund", "One stock", "Savings"], 2], ["What helps compound growth most?", ["More time", "Checking every day", "A lucky month"], 0], ["With Stack First, what share goes to saving and investing?", ["20%", "25%", "50%"], 2], ["$500 falls 30%. What is left?", ["$150", "$350", "$470"], 1], ["“Guaranteed to double in a week!” is most likely…", ["a scam", "a savings account", "a bond"], 0]],
      h: ["I set money aside before I spend.", "I think about how soon I’ll need money.", "I ask questions before I trust a money tip.", "I can stick to a plan when a friend wants to spend.", "I feel sure I can build wealth over time."],
    },
  },
  {
    id: "g68-accounts", band: "6-8", n: 1, title: "Amara picks an account", about: "Bank accounts and fees", mins: "60 minutes",
    steps: [
      { label: "Goals", k: "goals" },
      { label: "The question", k: "read", h: "Can a bank account cost you money?", p: ["Amara babysits and earns about $60 a month. With her mom’s help, she’s opening her first account.", "She finds three choices. One has a monthly fee. One charges for some cash machines, called ATMs. One has small costs for both.", "All three call themselves “great for students.”"], q: "What would you ask before picking one? List three questions with a partner." },
      { label: "Watch", k: "video", q: "Pause and talk: How can an account with no monthly fee still cost money?" },
      { label: "Big ideas", k: "learn", h: "Five things to know before you open an account", words: [["Interest", "Banks and credit unions pay you interest on savings. They lend that money to other people and charge them a higher rate."], ["Fees", "Charges for using the account. Look for monthly fees, ATM fees and overdraft fees."], ["Overdraft", "Spending more than you have. For everyday debit card purchases, a bank can’t charge an overdraft fee unless you said yes to that coverage."], ["Debit or credit", "A debit card spends your own money right away. A credit card borrows money you must pay back, with interest if you pay late or only part."], ["Deposit insurance", "Federal insurance protects up to $250,000 for each depositor, at each insured bank or credit union, in each type of account ownership."]], note: `${SF} means 50% to saving and investing, 25% to needs and 25% to wants. Not every family can save half, and that’s OK. Small steps count, and an account with low fees helps every dollar go further.` },
      { label: "Account lab", k: "acct" },
      { label: "What would you do?", k: "decide", s: "Amara has $20 in her account. A game she wants costs $24. She gets paid for babysitting on Friday. In this example, her bank’s overdraft fee is $30.", o: [["Say yes to overdraft coverage and buy it now", 0, "The $24 game ends up costing $54 with the fee, and her account drops to −$34."], ["Wait until Friday", 1, "She pays $24, with no fee and no debt. Waiting a few days saves her $30."], ["Try her debit card without the coverage", 0, "The purchase is declined, so there’s no fee. That’s safe, but she still doesn’t have the game. Checking her balance first saves the trouble."]] },
      { label: "Check", k: "check", q: [["An account charges $5 a month. How much is that in a year?", ["$5", "$50", "$60"], 2, "$5 × 12 = $60."], ["How can a bank pay you interest?", ["It prints the money", "It lends deposits to borrowers who pay interest", "Other savers pay it"], 1, "Banks earn interest on loans and share part of it with savers."], ["When you pay with a debit card, you’re using…", ["your own money", "a loan from the bank", "a gift card"], 0, "Debit takes money right out of your account."]], lv: {
        starter: [["A bank fee is…", ["Money the bank charges you", "Money the bank gives you", "A kind of coin"], 0, "A fee is a charge for using the account."], ["An account charges $2 a month. How much is that in a year?", ["$2", "$12", "$24"], 2, "$2 × 12 = $24."], ["Spending more than you have in your account is called…", ["an overdraft", "interest", "a deposit"], 0, "An overdraft can come with a fee."]],
        master: [["An account pays 2% interest and charges $5 a month. With $1,000 in it for a year, you…", ["gain $20", "lose $40", "break even"], 1, "You earn $20 in interest and pay $60 in fees."], ["What balance at 2% interest covers a $5 monthly fee?", ["$600", "$1,500", "$3,000"], 2, "The fee is $60 a year, and 2% of $3,000 is $60."], ["A $24 game bought with a $30 overdraft fee really costs…", ["$24", "$30", "$54"], 2, "$24 + $30 = $54."]],
      } },
      { label: "Teach it back", k: "team", h: "Make a fee finder guide", s: "Build a one-minute guide that helps a fifth grader spot the real cost of an account.", o: ["Researcher: list three fees to look for.", "Artist: draw one year of a $4 monthly fee.", "Skeptic: find a “no fee” offer and ask what it leaves out.", "Presenter: teach the guide to another team in one minute."], a: "A $4 monthly fee is $48 a year. If $300 earns 2%, that’s $6. $6 − $48 = −$42, so the account costs $42 a year.", roles: [["Researcher", "Lists three fees to look for."], ["Artist", "Draws a year of a small fee."], ["Skeptic", "Asks what a “no fee” offer leaves out."], ["Presenter", "Teaches it in one minute."]] },
      { label: "My money move", k: "move", q: "What are the first two questions you would ask before opening an account, and which adult could go with you?" },
    ],
    guide: {
      goal: ["Find the yearly cost of an account", "Explain how a bank can pay interest", "Compare debit and credit for a purchase"],
      time: [["5 min", "Read the question. Partners list three things to ask a bank."], ["2 min", "Play the student video and compare lists."], ["7 min", "Go over the big ideas. Act out a deposit that becomes a loan."], ["15 min", "Account lab. Find a saver who should pick each account."], ["6 min", "Debate Amara’s choice before showing results."], ["6 min", "Students answer the check questions on their own."], ["15 min", "Teams build their guide and teach it."], ["4 min", "Students write one money move."]],
      ask: ["Why might the best account for one person be wrong for another?", "When could a credit card be a better choice than debit? When is it riskier?", "Why do some people keep cash instead of using a bank?"],
      need: ["A device for each student or pair", "Paper and markers for the guide", "One real fee list from any bank or credit union (optional)"],
      help: ["Give a three-column chart: monthly fee, ATM fees, interest.", "Let students explain in their home language first, then in English.", "For more challenge, find the balance where 2% interest pays for a $5 monthly fee. ($3,000.)"],
      look: "The student multiplies monthly fees by 12, and names a saver’s habits before choosing an account.",
      home: "Ask your student to explain two kinds of bank fees. No need to share your own accounts or balances.",
      std: [["Saving 8-3", "Banks and credit unions pay savers interest and lend the money to borrowers who pay interest."], ["Saving 8-4", "Interest earned is the rate times the balance."], ["Saving 8-6", "Many accounts are federally insured up to set limits."], ["Spending 8-4", "People weigh the costs and benefits of each way to pay."]],
    },
    test: {
      q: [["What is an overdraft?", ["Spending more than you have in your account", "A kind of savings prize", "A tax on savings"], 0], ["A $6 monthly fee costs how much a year?", ["$6", "$60", "$72"], 2], ["Where does a bank get money to pay interest?", ["From printing cash", "From other savers’ fees only", "From interest on loans"], 2], ["$500 at 2% for one year earns…", ["$2", "$10", "$100"], 1], ["Deposit insurance protects…", ["anything you buy", "your deposits, up to a limit", "stocks that fall"], 1], ["A debit card uses…", ["borrowed money", "the bank’s money", "money in your account"], 2], ["A credit card can cost extra when…", ["you don’t pay the full bill", "you pay the full bill on time", "you keep it at home"], 0], ["An ATM outside your bank’s network may…", ["pay you interest", "charge a fee", "raise your balance"], 1], ["The best account for you depends on…", ["its color", "its ads", "how you’ll use it"], 2], ["An account earns $4 and charges $15 in fees. Net?", ["$19", "−$11", "$11"], 1]],
      h: ["I look for fees before I sign up.", "I check my balance before I buy.", "I ask questions when an offer sounds too good.", "I know who to ask about opening an account.", "I feel sure I can compare two accounts."],
    },
  },
];

export const lessonsFor = (band: string) => K8_LESSONS.filter((l) => l.band === band);
export const k8Lesson = (id: string) => K8_LESSONS.find((l) => l.id === id);

/* ---------- the full year: 8 units of 4 lessons in each band ---------- */
export type Unit = [title: string, lessons: string[]];
export const YEAR: Record<K8Slug, { name: string; mins: number; units: Unit[] }> = {
  "k-2": { name: "Money Explorers", mins: 30, units: [
    ["Needs and wants", ["Nia and the red kite", "Needs keep us safe and healthy", "Wants are fun extras", "Choosing between two things I want"]],
    ["Coins and counting", ["Leo and the sunflower seeds", "Name the coins", "Count coins to pay", "Trade coins for the same amount"]],
    ["Stack First: saving for a goal", ["My Stack jar", "Pick a goal and draw it", "Waiting is worth it", "Watch my jar grow"]],
    ["Jobs and earning", ["Jobs people do at school", "Jobs in my neighborhood", "Helping at home", "What I want to be"]],
    ["Smart choices at the store", ["Making a shopping list", "Same toy, two prices", "When I can’t buy it all", "Trading and swapping"]],
    ["Sharing and giving", ["Ways to help others", "Giving time, things and money", "Our class giving project", "How giving feels"]],
    ["Keeping money safe", ["Safe places for money", "What a bank does", "Lost and found money", "Asking a grown-up for help"]],
    ["Money in my world", ["Money around the world", "Why prices change", "My money story", "Celebrate my year of money skills"]],
  ] },
  "3-5": { name: "Money Builders", mins: 45, units: [
    ["Budgeting", ["Make a plan for your money", "Needs, wants and Stack First", "Track what I spend for a week", "Fix a budget that doesn’t work"]],
    ["Earning", ["Kai starts a plant stand", "Ways kids can earn", "Revenue, costs and profit", "Jobs and the skills they need"]],
    ["Saving", ["Short and long saving goals", "What a bank or credit union does", "Interest: money that grows", "Emergency money"]],
    ["Smart shopping", ["Unit prices and sizes", "Comparing brands", "Sales, coupons and deals", "Receipts and returns"]],
    ["Ads and choices", ["How ads get you to buy", "Influencers and sponsored posts", "Opportunity cost", "Friends, pressure and money"]],
    ["Borrowing and credit", ["Borrowing and paying back", "Why borrowing costs more", "IOUs and trust", "Credit cards and debit cards"]],
    ["Keeping money safe", ["Passwords and PINs", "Spotting scams", "Insurance: sharing risk", "Shopping safely online"]],
    ["Giving and the future", ["Giving and community", "Taxes pay for things we share", "Future Me: careers to explore", "My money plan showcase"]],
  ] },
  "6-8": { name: "Money Strategists", mins: 60, units: [
    ["Saving and investing", ["Save it or invest it?", "Compound growth", "Risk and return", "Index funds and diversification"]],
    ["Banking", ["Amara picks an account", "Bank fees and how to avoid them", "Debit cards, checks and mobile pay", "Reading a bank statement"]],
    ["Earning income", ["Paychecks and take-home pay", "Build a pay stub", "Taxes and what they fund", "Starting a side hustle"]],
    ["Budgeting with Stack First", ["Stack First and 50/30/20", "Tracking spending with apps", "Budgeting for a big goal", "When plans change"]],
    ["Credit and borrowing", ["Credit basics", "Interest on loans and cards", "Credit scores", "Buy now, pay later"]],
    ["Managing risk", ["Scams and staying safe online", "Identity theft", "Insurance basics", "Loot boxes and games of chance"]],
    ["Spending decisions", ["Needs and wants at 13", "Comparing big purchases", "Ads, influencers and FOMO", "Renting or buying"]],
    ["Planning my future", ["Careers and education paths", "The cost of college and training", "Giving and building community wealth", "Capstone: my five-year money plan"]],
  ] },
};
export const YMONTH = ["September", "October", "November", "December", "January", "February", "March", "April and May"];

/* ---------- Future Me ---------- */
/** [job, what they do, skills, try it] */
export const JOBS: [string, string, string, string][] = [
  ["Veterinarian", "Keeps pets and farm animals healthy.", "Science, kindness, steady hands", "Read about one animal. Teach a friend 3 facts."],
  ["Baker", "Makes bread and treats, and runs a shop.", "Measuring, planning, early mornings", "Double a recipe on paper."],
  ["Electrician", "Safely wires homes and schools. Many learn as paid apprentices.", "Math, problem solving, safety", "Count the lights in your classroom. Who put them there?"],
  ["Teacher", "Helps students learn every day.", "Listening, planning, patience", "Teach someone how to do one thing you’re good at."],
  ["Game designer", "Plans how games work and feel.", "Art, coding, story writing", "Draw a game with one rule and one goal."],
  ["Nurse", "Cares for people who are sick or hurt.", "Science, calm under pressure, teamwork", "List 3 ways you help people feel better."],
  ["Farmer", "Grows the food we eat.", "Science, weather, business", "Plant a seed and write down what changes."],
  ["Bank teller", "Helps people use and protect their money.", "Math, honesty, friendliness", "Practice counting back change."],
  ["Builder", "Builds homes, roads and bridges.", "Measuring, teamwork, safety", "Measure your desk. Draw it half as big."],
  ["Business owner", "Sells something people need or want.", "Planning, courage, math", "Think of one problem you could solve at school."],
  ["Scientist", "Asks questions and tests ideas.", "Curiosity, math, writing", "Write one question and how you’d test it."],
  ["Firefighter", "Responds to emergencies and teaches safety.", "Teamwork, fitness, quick thinking", "Plan two ways out of your home."],
];
export const ASKS = [
  "Tell me your first name and something you’re good at.",
  "Tell me about a time you helped a team.",
  "Tell me about a problem you solved. What did you do?",
  "What job sounds interesting to you, and why?",
];
export const SHINE: [string, string][] = [
  ["Voice", "Clear and easy to hear"],
  ["Eyes and smile", "Looks up and looks friendly"],
  ["Story", "Says what happened and what you did"],
  ["Listening", "Answers the question that was asked"],
];
/** What your money could become: [everyday choice, price] */
export const CHOICES: [string, number][] = [
  ["Snack from the store every school day for a month", 40],
  ["A movie ticket and popcorn", 22],
  ["In-game skins for a year", 120],
  ["A brand-name hoodie instead of a plain one (the extra cost)", 45],
  ["The newest headphones instead of basic ones (the extra cost)", 90],
  ["Streaming service for a year", 180],
  ["Arcade birthday party", 250],
  ["Limited sneakers instead of regular ones (the extra cost)", 110],
];

/** The demo student for each band. */
export const K8_STUDENT: Record<K8Slug, { name: string; initials: string; grade: string }> = {
  "k-2": { name: "Nora Park", initials: "NP", grade: "1st grade" },
  "3-5": { name: "Maya Carter", initials: "MC", grade: "4th grade" },
  "6-8": { name: "Owen Reyes", initials: "OR", grade: "7th grade" },
};
