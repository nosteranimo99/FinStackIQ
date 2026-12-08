import Image from "next/image";
import { HeroScenario } from "@/components/HeroScenario";
import { Shell } from "@/components/Shell";
import { ButtonLink, Kicker, Section } from "@/components/ui";
import { LESSONS, TOPICS } from "@/lib/course";
import { FACTS, PRICE_PER_STUDENT, ROADMAP } from "@/lib/sample";
import heroKids from "./hero-kids.jpg";

const FLOW = [
  ["5 min", "Warm-up", "One question to the room. Most students have never seen the number they are about to guess."],
  ["10 min", "The decision", "A real situation with three ways out. Every student picks one. No grade for the pick."],
  ["10 min", "The consequence and the coach", "The choice plays out with real numbers. The coach reacts, then asks the next question."],
  ["15 min", "Discussion", "Three prompts written into the lesson. The teacher runs the conversation, not the content."],
  ["5 min", "Reflection and exit ticket", "One sentence from each student. One thing to check before tomorrow."],
];

export default function HomePage() {
  return (
    <Shell bare>
      <section className="relative overflow-hidden border-b border-line">
        <Image src={heroKids} alt="" fill priority sizes="100vw" className="object-cover object-[50%_30%]" />
        <div className="hero-overlay absolute inset-0" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="slide-up">
            <Kicker>Ready-to-teach personal finance for high school</Kicker>
            <h1 className="font-display mt-4 text-4xl leading-[1.08] sm:text-5xl lg:text-[3.4rem]">
              Personal finance is now a graduation requirement. Most teachers assigned to it have never taught finance.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              FinStack IQ gives them a ready-to-teach, AI-powered course where students learn by making real money decisions and seeing the consequences. Teachers start free. Districts license the
              full platform.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/teacher">See the teacher workspace</ButtonLink>
              <ButtonLink href="/student" variant="outline">
                Try a lesson as a student
              </ButtonLink>
            </div>
            <p className="mt-6 text-sm text-faint">The free beta for teachers opens in early January 2027.</p>
          </div>
          <div className="fade-in" style={{ animationDelay: "200ms" }}>
            <HeroScenario />
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <Fact n={`${FACTS.statesRequiring} states`} d="require a personal finance course to graduate" s={FACTS.statesSource} />
          <Fact n={FACTS.californiaClass} d={`California’s first class with the requirement. Schools start offering the course in ${FACTS.californiaOffered}.`} />
          <Fact n={FACTS.studentsPerYear} d="students a year will need this course" />
          <Fact n={FACTS.fl4kidsStudents} d="Bay Area students already taught this way through FL4KID$" s={`${FACTS.fl4kidsYears} years · ${FACTS.stockMarketGameWins} Stock Market Game wins`} />
        </div>
      </section>

      <Section
        kicker="How a lesson runs"
        title="Forty-five minutes. The same shape every time, so a teacher who has never taught finance can teach it tomorrow."
        lead="Students do not read about money. They make a decision, watch it play out with real numbers, and talk it through with a coach that asks instead of tells."
      >
        <ol className="grid gap-3 md:grid-cols-5">
          {FLOW.map(([t, name, body], i) => (
            <li key={name} className="card-2 p-5">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-3xl text-teal leading-none">{i + 1}</span>
                <span className="text-xs font-bold text-muted">{t}</span>
              </div>
              <p className="mt-3 font-semibold">{name}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        kicker="The course the mandate asks for"
        title="Thirteen subjects in Education Code 51284.5. Thirteen lessons, ready to teach."
        lead="California’s AB 2927 names the subjects a one-semester personal finance course must cover. Each one has a lesson built around one decision a seventeen-year-old actually faces."
        className="border-t border-line"
      >
        <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map((t) => {
            const l = LESSONS.find((x) => x.topic === t.id);
            return (
              <li key={t.id} className="card-2 flex gap-4 p-4">
                <span className="font-display w-8 shrink-0 text-2xl text-teal">{t.n}</span>
                <div className="min-w-0">
                  <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-muted">{t.name}</p>
                  <p className="font-display mt-0.5 text-lg">{l?.title}</p>
                  <p className="mt-0.5 truncate text-sm text-muted">{l?.question}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/teacher/lessons/minimum-payment">Open a lesson plan</ButtonLink>
          <ButtonLink href="/student/play/minimum-payment" variant="outline">
            Play it as a student
          </ButtonLink>
        </div>
      </Section>

      <Section kicker="Built for the teacher who got assigned the course" title="Open it. Teach it. See who needs you." className="border-t border-line">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Ready to teach", "Every lesson comes with the objective, the key idea in plain words, a warm-up, discussion prompts and an exit ticket. No finance degree required."],
            ["See who needs you", "Each decision becomes a score. The dashboard shows who needs attention, who needs a nudge, and what to say to them."],
            ["Covers the whole mandate", "Thirteen lessons for the thirteen subjects, from banking to predatory lending, with the standard named on every plan."],
          ].map(([t, b]) => (
            <div key={t} className="card p-6">
              <p className="font-display text-2xl">{t}</p>
              <p className="mt-2 leading-relaxed text-muted">{b}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section kicker="Who it’s for" title="Users are students and their teachers. Customers are school districts." className="border-t border-line">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="card p-6">
            <Kicker>Users</Kicker>
            <p className="font-display mt-2 text-2xl">High school students and their teachers</p>
            <p className="mt-2 text-muted">Juniors and seniors taking the required course, and the teacher who was handed it.</p>
          </div>
          <div className="card p-6">
            <Kicker>Customers</Kicker>
            <p className="font-display mt-2 text-2xl">School districts, starting in California</p>
            <p className="mt-2 text-muted">Teachers start free. When a district sees three or four of them on the platform, it has a pipeline.</p>
          </div>
          <div className="card teal-wash p-6">
            <Kicker>Price</Kicker>
            <p className="font-display mt-2 text-2xl">${PRICE_PER_STUDENT} per student per year</p>
            <p className="mt-2 text-muted">A yearly district license that unlocks the full platform for every teacher and student.</p>
            <ButtonLink href="/district" size="sm" variant="outline" className="mt-4">
              See the district view
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section
        kicker="Proof"
        title="Literacy is knowing. Intelligence is doing."
        lead={`Through FL4KID$, this approach has already reached ${FACTS.fl4kidsStudents} Bay Area students over ${FACTS.fl4kidsYears} years, grades 4 through 12, with ${FACTS.stockMarketGameWins} Stock Market Game wins along the way. Gen Z scores ${FACTS.genZScore} on the personal finance questions that matter. The course is how that changes.`}
        className="border-t border-line"
      />

      <Section
        id="roadmap"
        kicker="Roadmap"
        title="The free beta first. Then districts, the game, and FinStack IQ Plus."
        lead="What we are building right now is the ready-to-teach course and the educator pipeline. The interactive game and the paid internship program follow."
        className="border-t border-line"
      >
        <ol className="grid gap-3">
          {ROADMAP.map((r) => (
            <li key={r.when} className={`card-2 flex flex-col gap-2 p-5 sm:flex-row sm:gap-6 ${r.done ? "teal-wash" : ""}`}>
              <span className="font-display w-56 shrink-0 text-lg text-teal">{r.when}</span>
              <span className="leading-relaxed text-muted">{r.what}</span>
            </li>
          ))}
        </ol>
      </Section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="card glow grid gap-6 p-8 sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <Kicker>For teachers on an intro call</Kicker>
              <h2 className="font-display mt-3 text-3xl leading-tight sm:text-4xl">Test the free beta with your students in early January 2027.</h2>
              <p className="mt-4 leading-relaxed text-muted">
                We are not asking for feedback yet. We will begin gathering it in January, once teachers are testing the platform with their students. Until then, look around: the teacher workspace,
                a lesson plan, and the student view are all open.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <ButtonLink href="/teacher">Open the teacher workspace</ButtonLink>
              <ButtonLink href="/tour" variant="ghost">
                Take the six-stop tour
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}

function Fact({ n, d, s }: { n: string; d: string; s?: string }) {
  return (
    <div>
      <p className="font-display text-3xl text-teal leading-none sm:text-4xl">{n}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
      {s ? <p className="mt-1 text-xs text-faint">{s}</p> : null}
    </div>
  );
}
