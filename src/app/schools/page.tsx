import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "For schools and districts" };

const TIERS = [
  {
    name: "Teacher",
    price: "Free",
    for: "One teacher, any number of classes",
    points: ["Class code for students to join", "All six Work-Ready modules for your class", "See each student's readiness, applications and placement", "Paycheck and budgeting tools for class"],
    cta: ["Open teacher dashboard", "/teacher"],
    tone: "bg-lime",
  },
  {
    name: "School partner",
    price: "Annual partnership",
    for: "A whole school: teachers, counselors and CTE staff",
    points: ["Everything in Teacher", "Counselor view for work permit coordination", "Priority internship seats for your students", "Term reports on readiness, placements, hours and wages"],
    cta: ["Talk to us", "/schools#contact"],
    tone: "bg-gold",
  },
  {
    name: "District partner",
    price: "Annual partnership",
    for: "District leaders across many schools",
    points: ["Everything in School partner", "District dashboard across every school", "Outcome data export for board and grant reporting", "Pathway alignment with the state personal finance requirement"],
    cta: ["See the district view", "/district"],
    tone: "bg-[#9ed2ff]",
  },
];

export default function SchoolsPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-16 px-4 py-12">
      <PageHead eyebrow="For schools and districts" title="Start free in a classroom. Grow into a district pathway.">
        Teachers use FinStack IQ free to get students work-ready and track their internship journey. When a school or district wants priority seats, counselor tools and outcome reporting, it becomes a partnership.
      </PageHead>

      <section className="grid gap-5 md:grid-cols-3">
        {TIERS.map((t) => (
          <div key={t.name} className="card flex flex-col overflow-hidden">
            <div className={`${t.tone} stack-stripes px-5 py-4`}>
              <p className="font-display text-2xl font-extrabold">{t.name}</p>
              <p className="font-bold">{t.price}</p>
            </div>
            <div className="flex flex-1 flex-col gap-4 p-5">
              <p className="text-sm text-muted">{t.for}</p>
              <ul className="space-y-2 text-ink-2">
                {t.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span aria-hidden className="text-green">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
              <Link href={t.cta[1]} className="btn btn-ghost mt-auto">
                {t.cta[0]}
              </Link>
            </div>
          </div>
        ))}
      </section>

      <section className="grid gap-8 md:grid-cols-2">
        <div className="space-y-3">
          <p className="eyebrow">The path</p>
          <h2 className="font-display text-3xl font-extrabold">How free use becomes a partnership</h2>
          <p className="text-ink-2">Every step gives a school something it can see before it&apos;s asked to pay.</p>
        </div>
        <ol className="space-y-3">
          {[
            ["A teacher starts free", "Creates a class, shares the code, and students start the Work-Ready Stack."],
            ["Students get placed", "Juniors and seniors apply and land paid internships. The teacher sees it all."],
            ["The school sees results", "Readiness, placements, verified hours and wages earned, by class."],
            ["The school partners", "Priority seats, counselor tools and term reports for the whole school."],
            ["The district scales it", "A pathway across schools, with outcome data for the board."],
          ].map(([t, b], i) => (
            <li key={t} className="card flex gap-4 p-4">
              <span className="font-display text-2xl font-extrabold text-green">{i + 1}</span>
              <span>
                <span className="block font-bold">{t}</span>
                <span className="text-ink-2">{b}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section id="contact" className="card grid gap-6 p-8 md:grid-cols-[1.3fr_1fr] md:items-center">
        <div className="space-y-2">
          <h2 className="font-display text-3xl font-extrabold">Bring FinStack IQ to your school</h2>
          <p className="text-ink-2">
            California public high schools must offer a personal finance course starting in 2027–28. FinStack IQ pairs that course with paid, real-world work for juniors and seniors.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <Link href="/teacher" className="btn btn-primary">
            Try the teacher dashboard
          </Link>
          <Link href="/district" className="btn btn-ghost">
            District view
          </Link>
        </div>
      </section>
    </main>
  );
}
