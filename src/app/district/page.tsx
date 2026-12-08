"use client";

import { useState, type FormEvent } from "react";
import { PageHead, Shell } from "@/components/Shell";
import { Kicker, Loading, Meter, Stat } from "@/components/ui";
import { TOPICS } from "@/lib/course";
import { useReady } from "@/lib/hooks";
import { DISTRICT, FACTS, PRICE_PER_STUDENT, districtTotals } from "@/lib/sample";
import { useApp } from "@/lib/store";

const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const num = (n: number) => n.toLocaleString("en-US");
const SCHOOL_DAYS = 180;

export default function DistrictPage() {
  const ready = useReady();
  const totals = districtTotals();
  const [seats, setSeats] = useState(totals.needsCourse);
  const requests = useApp((s) => s.licenseRequests);
  const requestLicense = useApp((s) => s.requestLicense);
  const [district, setDistrict] = useState("");
  const [contact, setContact] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!district.trim() || !contact.trim()) return;
    requestLicense({ district, seats, contact });
    setSent(true);
  };

  return (
    <Shell>
      <PageHead
        kicker="District view · sample district"
        title={DISTRICT.name}
        lead="Teachers start free. The district sees the pipeline that creates, and licenses the full platform for every student who needs the course."
        right={<span className="rounded-full border border-line px-3 py-1.5 text-xs font-bold text-muted">{DISTRICT.note}</span>}
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <Stat label="Schools on the platform" value={totals.schools} sub={`${totals.licensedSchools} licensed · ${totals.schools - totals.licensedSchools} on the free beta`} />
        <Stat label="Teachers started free" value={totals.freeTeachers} sub={`${totals.activeClasses} active classes`} />
        <Stat label="Students on the platform" value={num(totals.studentsOnPlatform)} sub="Joined with a class code" />
        <Stat label="Will need the course" value={num(totals.needsCourse)} sub="Juniors and seniors, this district" />
        <Stat label="Licensed seats" value={num(totals.licensedSeats)} sub={`${money(totals.licenseValue)} per year`} accent />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <section className="card overflow-x-auto">
          <div className="flex items-end justify-between p-5 pb-3">
            <div>
              <Kicker>Pipeline</Kicker>
              <h2 className="font-display mt-1 text-2xl">From free teachers to a license</h2>
            </div>
          </div>
          <table className="table w-full text-sm">
            <thead>
              <tr>
                <th>School</th>
                <th>Free teachers</th>
                <th>Classes</th>
                <th>Students on</th>
                <th>Need the course</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {DISTRICT.schools.map((s) => (
                <tr key={s.name}>
                  <td className="font-semibold">{s.name}</td>
                  <td>{s.freeTeachers}</td>
                  <td>{s.activeClasses}</td>
                  <td>
                    <span className="flex items-center gap-2">
                      <span className="w-10 font-semibold">{s.studentsOnPlatform}</span>
                      <Meter value={(s.studentsOnPlatform / s.needsCourse) * 100} className="w-20" animate={false} />
                    </span>
                  </td>
                  <td>{s.needsCourse}</td>
                  <td>
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-[0.72rem] font-extrabold ${s.licensed ? "bg-teal text-bg" : "border border-teal-deep text-teal"}`}>
                      {s.licensed ? "Licensed" : "Free beta"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="card p-5 sm:p-6 self-start">
          <Kicker>License</Kicker>
          <h2 className="font-display mt-1 text-2xl">${PRICE_PER_STUDENT} per student per year</h2>
          <p className="mt-1 text-sm text-muted">One yearly license per student unlocks the full platform for every teacher and class in the district.</p>
          <label className="mt-5 grid gap-1.5 text-sm font-bold">
            Students who need the course
            <input className="input" type="number" min={1} step={10} value={seats} onChange={(e) => setSeats(Math.max(1, Number(e.target.value) || 1))} />
          </label>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="card-2 p-3.5">
              <p className="text-[0.68rem] font-extrabold tracking-[0.16em] uppercase text-muted">Per year</p>
              <p className="font-display mt-1 text-2xl text-teal">{money(seats * PRICE_PER_STUDENT)}</p>
            </div>
            <div className="card-2 p-3.5">
              <p className="text-[0.68rem] font-extrabold tracking-[0.16em] uppercase text-muted">Per student, per school day</p>
              <p className="font-display mt-1 text-2xl">${(PRICE_PER_STUDENT / SCHOOL_DAYS).toFixed(2)}</p>
            </div>
          </div>
          <p className="mt-3 text-xs text-faint">Based on a {SCHOOL_DAYS}-day school year.</p>
        </section>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <section className="card p-5 sm:p-6">
          <Kicker>Coverage</Kicker>
          <h2 className="font-display mt-1 text-2xl">13 of 13 subjects</h2>
          <p className="mt-1 text-sm text-muted">Every subject named in Education Code 51284.5 has a ready-to-teach lesson.</p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {TOPICS.map((t) => (
              <li key={t.id} className="rounded-full border border-line bg-bg px-2.5 py-1 text-xs font-semibold">
                {t.name}
              </li>
            ))}
          </ul>
        </section>
        <section className="card p-5 sm:p-6">
          <Kicker>The mandate</Kicker>
          <h2 className="font-display mt-1 text-2xl">The clock is running</h2>
          <ol className="mt-4 grid gap-3">
            {[
              ["Now", `Free teacher beta. ${FACTS.statesRequiring} states already require the course (${FACTS.statesSource}).`],
              [FACTS.californiaOffered, "California high schools begin offering the AB 2927 course."],
              [FACTS.californiaClass, "Every graduate must have passed it."],
            ].map(([when, what]) => (
              <li key={when} className="flex gap-3">
                <span className="w-24 shrink-0 font-display text-lg text-teal">{when}</span>
                <span className="text-sm text-muted leading-relaxed">{what}</span>
              </li>
            ))}
          </ol>
        </section>
        <section className="card p-5 sm:p-6">
          <Kicker>Outcomes · sample</Kicker>
          <h2 className="font-display mt-1 text-2xl">Decision scores rise with practice</h2>
          <div className="mt-4 grid gap-3">
            <div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Week 1 average</span>
                <span className="font-extrabold">{DISTRICT.outcomes.week1Score}</span>
              </div>
              <Meter value={DISTRICT.outcomes.week1Score} className="mt-1" />
            </div>
            <div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Week 4 average</span>
                <span className="font-extrabold text-teal">{DISTRICT.outcomes.week4Score}</span>
              </div>
              <Meter value={DISTRICT.outcomes.week4Score} className="mt-1" />
            </div>
            <p className="text-sm text-muted">{DISTRICT.outcomes.scenariosPerStudent} scenarios decided per student so far.</p>
          </div>
        </section>
      </div>

      <section className="card teal-wash mt-6 mb-16 grid gap-6 p-6 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Kicker>Request a license</Kicker>
          <h2 className="font-display mt-1 text-2xl">Bring the course to every school</h2>
          <p className="mt-2 text-sm text-muted leading-relaxed">Tell us the district and roughly how many students will take the course. Teachers who already started free keep everything.</p>
          {!ready ? (
            <Loading label="Loading" />
          ) : requests.length ? (
            <ul className="mt-4 grid gap-2 text-sm">
              {requests.map((r) => (
                <li key={r.t} className="card-2 p-3">
                  <span className="font-semibold">{r.district}</span> · {num(r.seats)} students · {r.contact}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <form onSubmit={submit} className="grid gap-3">
          <label className="grid gap-1.5 text-sm font-bold">
            District
            <input className="input" value={district} onChange={(e) => setDistrict(e.target.value)} placeholder="Your Unified School District" />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-bold">
              Students
              <input className="input" type="number" min={1} value={seats} onChange={(e) => setSeats(Math.max(1, Number(e.target.value) || 1))} />
            </label>
            <label className="grid gap-1.5 text-sm font-bold">
              Your name and role
              <input className="input" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Director of Curriculum" />
            </label>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" className="btn btn-primary" disabled={!district.trim() || !contact.trim()}>
              Request a license · {money(seats * PRICE_PER_STUDENT)} per year
            </button>
            {sent ? <span className="text-sm font-bold text-teal pop-in">Saved to this preview. Nothing is sent.</span> : null}
          </div>
        </form>
      </section>
    </Shell>
  );
}
