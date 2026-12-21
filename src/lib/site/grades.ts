// Grade bands from the FinStack IQ 2027 demo. Grades 9–12 is the main course.
export type Band = {
  slug: string;
  label: string;
  title: string;
  mins: string;
  blurb: string;
  lessons: [string, string][];
};

export const COURSES = [
  "Banking & Everyday Money", "Budgeting & Independent Living", "Employment & Net Income", "Credit & Credit Scores",
  "Loans & Borrowing", "Insurance & Managing Risk", "Taxes & the Tax System", "Investing & Building Wealth",
  "Consumer Protection & Scams", "Paying for College & Career Training", "Money Psychology", "Charitable Giving",
  "Major Decisions & Digital Money",
];

export const LEVEL_UP = ["Get Hired", "Gambling and the Prediction Markets", "Invest in Yourself", "Stack First"];

export const BANDS: Band[] = [
  {
    slug: "9-12", label: "9–12", title: "The personal finance course", mins: "45- to 90-minute lessons",
    blurb: "13 courses for state graduation requirements, plus free Level Up classes.",
    lessons: [],
  },
  {
    slug: "k-2", label: "K–2", title: "Stories and coin games", mins: "30-minute lessons",
    blurb: "Short stories, money games and videos for the youngest learners.",
    lessons: [["Nia and the red kite", "Needs, wants and stacking coins first"], ["Leo and the sunflower seeds", "Naming, counting and trading coins"]],
  },
  {
    slug: "3-5", label: "3–5", title: "Plans and first businesses", mins: "45-minute lessons",
    blurb: "Make a money plan and run a pretend first business.",
    lessons: [["Make a plan for your money", "A first money plan"], ["Kai starts a plant stand", "A first small business"]],
  },
  {
    slug: "6-8", label: "6–8", title: "Save it or invest it?", mins: "60-minute lessons",
    blurb: "Saving, investing and choosing a first account.",
    lessons: [["Save it or invest it?", "How saved and invested money grow"], ["Amara picks an account", "Choosing a bank account"]],
  },
];
