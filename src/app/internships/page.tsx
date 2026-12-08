import type { Metadata } from "next";
import Image from "next/image";
import { Shell } from "@/components/Shell";
import { Kicker, PhotoTile } from "@/components/ui";
import friendsTablet from "@/photos/friends-tablet.jpg";
import hardhats from "@/photos/hardhats.jpg";
import mentorLaptop from "@/photos/mentor-laptop.jpg";
import overheadTable from "@/photos/overhead-table.jpg";
import workshop from "@/photos/workshop.jpg";
import { InterestForm } from "./InterestForm";

export const metadata: Metadata = {
  title: "FinStack IQ Plus · Paid internships for juniors and seniors",
  description: "FinStack IQ Plus is a paid internship for 11th and 12th graders who finish the FinStack IQ course. Summer 2027 pilot in San Francisco and Oakland.",
};

const STEPS = [
  ["Pass the course", "Thirteen lessons and a strong decision score."],
  ["Apply with your teacher", "One application. Your dashboard backs it up."],
  ["Work the summer", "Paid hours with a mentor at a Bay Area employer."],
  ["Show what you learned", "A showcase, a certificate, and the fall cohort."],
];

const HOSTS = ["Banks and credit unions", "Trades and manufacturing", "Nonprofits", "City agencies", "Small businesses"];

const WHEN = [
  ["Summer 2027", "Pilot: 100 students, San Francisco and Oakland."],
  ["2027–28", "Fall and spring internships for 200."],
];

export default function InternshipsPage() {
  return (
    <Shell bare>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:py-20 lg:grid-cols-2 lg:items-center">
          <div className="slide-up">
            <Kicker>FinStack IQ Plus</Kicker>
            <h1 className="font-display mt-4 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">Finish the course. Start the job.</h1>
            <p className="mt-6 text-lg leading-relaxed text-muted sm:text-xl">
              A paid internship for juniors and seniors in San Francisco and Oakland.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#interest" className="btn btn-primary">
                I’m interested
              </a>
              <a href="#employers" className="btn btn-outline">
                Host an intern
              </a>
            </div>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-3xl fade-in">
            <Image src={hardhats} alt="A supervisor shows two young workers a window frame on a factory floor" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <div className="grid gap-5 md:grid-cols-3">
          <PhotoTile eyebrow="For students" title="Paid. Mentored. Real." body="A summer at a Bay Area employer, with a mentor, a paycheck and a certificate." href="#interest" cta="Count me in" photo={workshop} />
          <PhotoTile eyebrow="For employers" title="Interns who already know money." body="Every intern has passed the course and keeps a coach all summer." href="#employers" cta="Host an intern" photo={friendsTablet} />
          <PhotoTile eyebrow="For districts" title="Work-based learning, covered." body="Internships count toward pathway hours. Licensed districts go first." href="/district" cta="District view" photo={overheadTable} />
        </div>
      </section>

      <section className="light">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
          <Kicker>How it works</Kicker>
          <h2 className="font-display mt-3 text-3xl leading-tight sm:text-4xl">Four steps from the classroom to a paycheck.</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-4">
            {STEPS.map(([t, b], i) => (
              <li key={t} className="card p-6">
                <span className="font-display text-4xl leading-none text-teal-deep">{i + 1}</span>
                <p className="font-display mt-4 text-xl">{t}</p>
                <p className="mt-2 leading-relaxed text-muted">{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="employers" className="relative overflow-hidden border-y border-line">
        <Image src={mentorLaptop} alt="" fill sizes="100vw" className="object-cover object-[50%_40%]" />
        <div className="band-overlay absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <Kicker>Who hosts</Kicker>
          <h2 className="font-display mt-3 max-w-2xl text-3xl leading-tight sm:text-4xl">A teenager who can read a pay stub, on your team for the summer.</h2>
          <ul className="mt-8 flex flex-wrap gap-2">
            {HOSTS.map((h) => (
              <li key={h} className="chip">
                {h}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="interest" className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:py-20 lg:grid-cols-2 lg:items-start">
        <div>
          <Kicker>When</Kicker>
          <h2 className="font-display mt-3 text-3xl leading-tight sm:text-4xl">A pilot first. Then every semester.</h2>
          <ol className="mt-6 grid gap-2">
            {WHEN.map(([when, what]) => (
              <li key={when} className="card-2 flex flex-col gap-1 p-4 sm:flex-row sm:gap-5">
                <span className="font-display shrink-0 text-teal sm:w-36">{when}</span>
                <span className="text-muted">{what}</span>
              </li>
            ))}
          </ol>
        </div>
        <InterestForm />
      </section>
    </Shell>
  );
}
