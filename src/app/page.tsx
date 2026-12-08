import Image from "next/image";
import Link from "next/link";
import { HeroScenario } from "@/components/HeroScenario";
import { Shell } from "@/components/Shell";
import { ButtonLink, Kicker, PhotoTile } from "@/components/ui";
import { FACTS, PRICE_PER_STUDENT, ROADMAP } from "@/lib/sample";
import classroomFilm from "@/photos/classroom-film.jpg";
import piggyBank from "@/photos/piggy-bank.jpg";
import readingFront from "@/photos/reading-front.jpg";
import studentDesk from "@/photos/student-desk.jpg";
import studentLaptop from "@/photos/student-laptop.jpg";
import teacherHands from "@/photos/teacher-hands.jpg";
import workshop from "@/photos/workshop.jpg";
import heroKids from "./hero-kids.jpg";

export default function HomePage() {
  return (
    <Shell bare>
      <section className="relative overflow-hidden border-b border-line">
        <Image src={heroKids} alt="" fill priority sizes="100vw" className="object-cover object-[50%_30%]" />
        <div className="hero-overlay absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:py-36">
          <div className="slide-up max-w-xl">
            <Kicker>
              Required in {FACTS.statesRequiring} states. California’s {FACTS.californiaClass}.
            </Kicker>
            <h1 className="font-display mt-4 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">Personal finance is now required. Most teachers have never taught it.</h1>
            <p className="mt-6 text-lg leading-relaxed text-muted sm:text-xl">Ready to teach. AI-powered. Teachers start free.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/teacher">See the teacher workspace</ButtonLink>
              <ButtonLink href="/student" variant="outline">
                Try a lesson
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <div className="grid gap-5 md:grid-cols-3">
          <PhotoTile eyebrow="For teachers" title="Open it. Teach it tomorrow." body="Plan, prompts, exit ticket. Nothing to prepare." href="/teacher" cta="Teacher workspace" photo={teacherHands} />
          <PhotoTile eyebrow="For students" title="Make the call. Live with it." body="Real decisions. Real numbers. A coach that asks." href="/student" cta="Play a lesson" photo={studentDesk} />
          <PhotoTile eyebrow="For districts" title={`$${PRICE_PER_STUDENT} per student per year.`} body="Teachers start free. Districts license the platform." href="/district" cta="District view" photo={readingFront} />
        </div>
      </section>

      <section className="border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-20 text-center sm:py-28">
          <p className="font-display mx-auto max-w-4xl text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
            Literacy is knowing. <span className="text-teal">Intelligence is doing.</span>
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:py-20 lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-auto lg:min-h-[460px]">
          <Image src={studentLaptop} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_58%]" />
        </div>
        <div>
          <h2 className="font-display text-3xl leading-tight sm:text-4xl">One decision. Three ways out.</h2>
          <div className="mt-6">
            <HeroScenario />
          </div>
        </div>
      </section>

      <section className="light">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:py-20 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl">
            <Image src={piggyBank} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 className="font-display text-3xl leading-tight sm:text-4xl">Thirteen subjects. Thirteen lessons.</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">From banking to predatory lending, every subject in AB 2927.</p>
            <ButtonLink href="/teacher/lessons/minimum-payment" variant="outline" className="mt-8">
              Open a lesson plan
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-line">
        <Image src={classroomFilm} alt="" fill sizes="100vw" className="object-cover object-[50%_35%]" />
        <div className="band-overlay absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <Kicker>Proof</Kicker>
          <p className="font-display mt-3 text-5xl leading-none sm:text-7xl">{FACTS.fl4kidsStudents}</p>
          <p className="mt-4 max-w-md text-xl leading-snug sm:text-2xl">Bay Area students taught this way through FL4KID$.</p>
          <p className="mt-3 text-muted">
            {FACTS.fl4kidsYears} years · {FACTS.stockMarketGameWins} Stock Market Game wins
          </p>
        </div>
      </section>

      <section id="roadmap" className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div>
          <Kicker>What’s next</Kicker>
          <h2 className="font-display mt-3 text-3xl leading-tight sm:text-4xl">The free beta first.</h2>
          <ol className="mt-6 grid gap-2">
            {ROADMAP.map((r) => {
              const cls = `card-2 flex flex-col gap-1 p-4 sm:flex-row sm:gap-5 ${r.done ? "teal-wash" : ""}`;
              const inner = (
                <>
                  <span className="font-display shrink-0 text-teal sm:w-52">{r.when}</span>
                  <span className="text-muted">{r.what}</span>
                </>
              );
              return (
                <li key={r.when}>
                  {r.href ? (
                    <Link href={r.href} className={`${cls} transition hover:border-teal-deep`}>
                      {inner}
                    </Link>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
        <Link href="/internships" className="tile self-start">
          <div className="photo">
            <Image src={workshop} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="p-6">
            <Kicker>FinStack IQ Plus</Kicker>
            <p className="font-display mt-2 text-2xl leading-tight">Paid internships for juniors and seniors.</p>
            <p className="mt-2 text-muted">Summer 2027 pilot in San Francisco and Oakland.</p>
            <p className="mt-5 font-bold text-teal">Internships →</p>
          </div>
        </Link>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="card glow flex flex-col gap-6 p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="font-display text-3xl leading-tight sm:text-4xl">Free beta for teachers, early January 2027.</h2>
            <div className="flex shrink-0 flex-wrap gap-3">
              <ButtonLink href="/teacher">Teacher workspace</ButtonLink>
              <ButtonLink href="/tour" variant="ghost">
                Take the tour
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
