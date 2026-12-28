// Grade bands, with content from the FinStack IQ 2027 demo (K–8 slice and the 9–12 course).

export type Video = { src: string; poster: string; title: string; dur: string };
export type Muvz = { q: string; a: [string, string][] };

export type Band = {
  slug: string;
  label: string;
  title: string;
  mins: string;
  blurb: string;
  /** Lessons open now: [title, what students do, minutes] */
  open: [string, string, string][];
  /** The year's topics: [title, what students do] */
  topics: [string, string][];
  stack: string;
  muvz?: Muvz;
  prompts: [string, string][];
  ask: string;
  videos: Video[];
  /** Teacher prep videos (K–8) */
  prep?: Video[];
};

export const COURSES = [
  "Banking & Everyday Money", "Budgeting & Independent Living", "Employment & Net Income", "Credit & Credit Scores",
  "Loans & Borrowing", "Insurance & Managing Risk", "Taxes & the Tax System", "Investing & Building Wealth",
  "Consumer Protection & Scams", "Paying for College & Career Training", "Money Psychology", "Charitable Giving",
  "Major Decisions & Digital Money",
];

const v = (id: string, title: string, dur: string): Video => ({ src: `/media/vid-${id}.mp4`, poster: `/media/vid-${id}.jpg`, title, dur });

/** K–8 videos from the 2027 demo: student-<id> and prep-<id> files in /public/media. */
const sv = (id: string, title: string, dur: string): Video => ({ src: `/media/student-${id}.mp4`, poster: `/media/student-${id}.jpg`, title, dur });
const pv = (id: string, title: string, dur: string): Video => ({ src: `/media/prep-${id}.mp4`, poster: `/media/prep-${id}.jpg`, title, dur });

export const BANDS: Band[] = [
  {
    slug: "k-2", label: "K–2", title: "Stories and coin games", mins: "30-minute lessons",
    blurb: "Short stories, coin games and read-aloud help for the youngest learners.",
    open: [
      ["Nia and the red kite", "Needs, wants and stacking coins first", "30 minutes"],
      ["Leo and the sunflower seeds", "Naming, counting and trading coins", "30 minutes"],
    ],
    topics: [
      ["Nia and the red kite", "Needs, wants and stacking first"],
      ["Coins and what they’re worth", "Name, count and trade coins"],
      ["Jobs people do to earn money", "Explore jobs at school and in town"],
      ["Making choices at the store", "Pick one thing and let another go"],
      ["Sharing and giving", "Choose a way to help others"],
      ["Keeping money safe", "Find safe places for money"],
    ],
    stack: "Put some coins in your Stack jar before you spend any.",
    muvz: {
      q: "Your grandpa gives you 4 coins. You see bubbles for 4 coins, and you are stacking for a ball.",
      a: [
        ["Buy the bubbles with all 4 coins", "Bubbles are fun! But your Stack jar did not grow. How will you feel when you see the ball?"],
        ["Stack all 4 coins", "Wow, your jar is growing fast! Will you want a little fun, too?"],
        ["Stack 2 and keep 2", "You did both! You have some for now and some for the ball. How did you decide?"],
      ],
    },
    prompts: [
      ["Wonder", "Why do people use money instead of trading toys?"],
      ["Talk", "Is a birthday cake a need or a want?"],
      ["Try it", "Count 10 counters into a Stack cup, two at a time."],
    ],
    ask: "What would you stack coins for?",
    videos: [sv("k2", "Nia stacks first", "0:59"), sv("k2b", "Big coin, small coin", "0:53")],
    prep: [pv("k2", "Prep: Nia and the red kite", "2:02"), pv("k2b", "Prep: Leo and the sunflower seeds", "2:00")],
  },
  {
    slug: "3-5", label: "3–5", title: "Plans and first businesses", mins: "45-minute lessons",
    blurb: "A first money plan, a pretend small business and smart shopping.",
    open: [
      ["Make a plan for your money", "Earning, a weekly plan and a savings goal", "45 minutes"],
      ["Kai starts a plant stand", "Price, profit and learning new skills", "45 minutes"],
    ],
    topics: [
      ["Make a plan for your money", "Build a weekly budget for a goal"],
      ["Ways kids can earn", "Turn a skill into a small business"],
      ["Smart shopping and unit prices", "Compare sizes and prices"],
      ["What a bank or credit union does", "See how savings earns interest"],
      ["Ads and how they get you to buy", "Spot the tricks in an ad"],
      ["Borrowing and paying back", "See why borrowing costs more"],
    ],
    stack: "Stack half for your goal. Then use a quarter for needs and a quarter for wants.",
    muvz: {
      q: "You sold bracelets and made $12. A friend wants to go to the movies. Bead supplies for next week cost $5.",
      a: [
        ["Spend it all at the movies", "Great night out! But there’s no money for beads, so you can’t sell any next week. What did the movie really cost you?"],
        ["Buy beads with all $12", "You can make a lot more bracelets. What if they don’t all sell?"],
        ["Buy $5 of beads, stack $4, spend $3", "You can keep earning, saving and having fun. Is $3 enough for what you want?"],
      ],
    },
    prompts: [
      ["Wonder", "Why do stores put candy next to the checkout?"],
      ["Talk", "Two friends earn the same money. One saves more. Why might that happen?"],
      ["Try it", "Plan a class snack for $20. What do you leave out?"],
    ],
    ask: "If you earned $16, what would your plan be?",
    videos: [sv("g35", "Give every dollar a job", "1:15"), sv("g35b", "From a birthday gift to a business", "1:06")],
    prep: [pv("g35", "Prep: Make a plan for your money", "2:16"), pv("g35b", "Prep: Kai starts a plant stand", "2:01")],
  },
  {
    slug: "6-8", label: "6–8", title: "Save it or invest it?", mins: "60-minute lessons",
    blurb: "Saving, investing, bank accounts and staying safe from scams.",
    open: [
      ["Save it or invest it?", "Compound growth, risk and time", "60 minutes"],
      ["Amara picks an account", "Fees, interest and debit or credit", "60 minutes"],
    ],
    topics: [
      ["Save it or invest it?", "Compare a jar, savings and investing"],
      ["Bank accounts and fees", "Read a fee list and pick an account"],
      ["Paychecks and take-home pay", "Build a pay stub"],
      ["Credit basics", "See what borrowing really costs"],
      ["Scams and staying safe online", "Find the red flags"],
      ["Loot boxes and games of chance", "Do the math on random prizes"],
    ],
    stack: "Save and invest half first, then live on the rest: 25% for needs and 25% for wants.",
    muvz: {
      q: "You made $60 mowing lawns. The mower needs a $20 part. A game you want is on sale for $45, today only.",
      a: [
        ["Grab the game before the sale ends", "You got the deal. But the mower won’t run, so next week’s $60 is gone, too. Who does a “today only” sale help most?"],
        ["Fix the mower and stack the other $40", "Your business keeps running and your stack grows. How long can you keep going with nothing for fun?"],
        ["Fix the mower, stack $25, put $15 toward the game", "You protected your income first. How many weeks until the game? Will it go on sale again?"],
      ],
    },
    prompts: [
      ["Wonder", "Why might two people pay different interest rates?"],
      ["Talk", "Is a loot box a purchase or a bet?"],
      ["Try it", "Work out how long $100 takes to double at 5% and at 10%."],
    ],
    ask: "What’s one thing you’d save for, and one thing you’d invest for?",
    videos: [sv("g68", "Money that grows on itself", "1:46"), sv("g68b", "The account that cost $60", "1:48")],
    prep: [pv("g68", "Prep: Save it or invest it?", "2:26"), pv("g68b", "Prep: Amara picks an account", "2:03")],
  },
  {
    slug: "9-12", label: "9–12", title: "The personal finance course", mins: "60-minute lessons",
    blurb: "13 courses in one semester, built for state graduation requirements.",
    open: [
      ["Banking & Everyday Money", "Checking and savings, fees, and what interest really pays", "3 lessons"],
      ["Budgeting & Independent Living", "Take-home pay, needs and wants, and a Stack First plan", "5 lessons"],
    ],
    topics: COURSES.map((c) => [c, ""]),
    stack: "Plan with take-home pay. Save and invest 50% first, then 25% for needs and 25% for wants.",
    prompts: [
      ["Wonder", "Why might two people with the same paycheck end up in very different places?"],
      ["Talk", "Is a $12 monthly bank fee a big deal? Do the math for a year."],
      ["Try it", "Split a $600 paycheck between checking and savings."],
    ],
    ask: "If your first paycheck were $1,600, what would your Stack First numbers be?",
    videos: [
      v("b1", "Where should your paycheck land?", "1:15"),
      v("b2", "How not to pay your bank", "1:14"),
      v("g1", "The number you really get to plan with", "1:30"),
      v("g4", "Need it or want it?", "2:10"),
    ],
  },
];

export const bandClass = (slug: string) => `c-${slug.replace("-", "")}`;

/** Get Hired: the 8-unit job-readiness course for 11th and 12th graders. */
export const GET_HIRED: [string, Video][] = [
  ["Your résumé, LinkedIn and network", v("i1", "Get noticed for the right reasons", "2:30")],
  ["Find and apply for jobs, in person and remote", v("i6", "Find real openings, skip the scams", "2:50")],
  ["Work permits, teen work rules and your rights", v("i7", "Know the rules, know your rights", "2:50")],
  ["Interviews and dressing the part", v("i2", "Walk in ready", "2:45")],
  ["Before your first paycheck: direct deposit, W-4s and pay stubs", v("i3", "Where did my money go?", "2:50")],
  ["At work: etiquette and tough conversations", v("i4", "Professional from day one", "2:55")],
  ["Now that you’re paid: your Stack First plan", v("i8", "Make your paycheck work for you", "2:50")],
  ["Prepare for your mock interview", v("i5", "Interview day is coming", "2:40")],
];

/** Family games from the 2027 demo. */
export const NEED_WANT: [string, "n" | "w"][] = [
  ["Dinner", "n"], ["Movie tickets", "w"], ["Bus fare to school", "n"],
  ["A second pair of light-up shoes", "w"], ["Medicine when you’re sick", "n"], ["A new phone case", "w"],
];
export const SCAMS: [string, "s" | "o", string][] = [
  ["“You won a free tablet! Just send us your password.”", "s", "Never share a password to get a prize."],
  ["Your school sends home a flyer about picture day.", "o", "You expected it, and it asks for nothing secret."],
  ["A player in a game says, “Click this link for free coins!”", "s", "Links for free stuff are a common trick."],
  ["A text says, “Your account is locked. Send your PIN.”", "s", "Real banks don’t ask for your PIN by text."],
  ["Your library emails that your book is ready.", "o", "You asked for the book, so this makes sense."],
  ["Someone online says, “Don’t tell your parents.”", "s", "Secrets from your family are a big red flag. Tell an adult."],
];
