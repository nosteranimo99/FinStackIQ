import Link from "next/link";
import { demoHref } from "@/lib/site/demo";
import { COURSES } from "@/lib/site/grades";

/** The grades 9–12 main course panel (home page and the 9–12 page). */
export function GradeBands({ cta = true }: { cta?: boolean }) {
  return (
    <div className="gb-panel c-912">
      <div className="gb-head">
        <div>
          <span className="tag">Main course · Grades 9–12</span>
          <h3>The personal finance course</h3>
          <p className="muted">13 courses in 80 class days, built for state graduation requirements. Pre- and post-tests show growth.</p>
        </div>
        {cta && <Link className="btn" href={demoHref("teacher", { grades: "9-12" })}>Take the 2 minute tour</Link>}
      </div>
      <ol className="gb-courses">
        {COURSES.map((c, i) => (
          <li key={c}><span>{i + 1}</span>{c}</li>
        ))}
      </ol>
    </div>
  );
}
