import Link from "next/link";

const COURSES = [
  "Banking & Everyday Money", "Budgeting & Independent Living", "Employment & Net Income", "Credit & Credit Scores",
  "Loans & Borrowing", "Insurance & Managing Risk", "Taxes & the Tax System", "Investing & Building Wealth",
  "Consumer Protection & Scams", "Paying for College & Career Training", "Money Psychology", "Charitable Giving",
  "Major Decisions & Digital Money",
];
const BONUS = ["Get Hired", "Gambling and the Prediction Markets", "Invest in Yourself", "Stack First"];

export function GradeBands() {
  return (
    <div className="gb-panel c-912">
      <div className="gb-head">
        <div>
          <span className="tag">Main course · Grades 9–12</span>
          <h3>The personal finance course</h3>
          <p className="muted">13 courses in 80 class days, built for state graduation requirements. Pre- and post-tests show growth.</p>
        </div>
        <Link className="btn" href="/dashboard/teacher">Check out our demo</Link>
      </div>
      <ol className="gb-courses">
        {COURSES.map((c, i) => (
          <li key={c}><span>{i + 1}</span>{c}</li>
        ))}
      </ol>
      <p className="gb-bonus"><b>Free Level Up classes:</b> {BONUS.join(" · ")}</p>
    </div>
  );
}
