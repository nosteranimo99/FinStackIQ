"use client";

import { useState, type FormEvent } from "react";
import { PageHead, Shell } from "@/components/Shell";
import { Kicker, Loading, Meter, Stat } from "@/components/ui";
import { useReady } from "@/lib/hooks";
import { DISTRICT, PRICE_PER_STUDENT, districtTotals } from "@/lib/sample";
import { useApp } from "@/lib/store";

const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const num = (n: number) => n.toLocaleString("en-US");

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
      <PageHead kicker="District view · sample" title={DISTRICT.name} lead="Teachers start in the beta. The district licenses the full platform." />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <Stat label="Schools" value={totals.schools} />
        <Stat label="Beta teachers" value={totals.freeTeachers} />
        <Stat label="Students on" value={num(totals.studentsOnPlatform)} />
        <Stat label="Need the course" value={num(totals.needsCourse)} />
        <Stat label="Licensed seats" value={num(totals.licensedSeats)} sub={`${money(totals.licenseValue)} per year`} accent />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <section className="card overflow-x-auto">
          <div className="p-5 pb-3">
            <Kicker>Pipeline</Kicker>
            <h2 className="font-display mt-1 text-2xl">From beta teachers to a license</h2>
          </div>
          <table className="table w-full text-sm">
            <thead>
              <tr>
                <th>School</th>
                <th>Beta teachers</th>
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
                      {s.licensed ? "Licensed" : "Beta"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="card self-start p-5 sm:p-6">
          <Kicker>License</Kicker>
          <h2 className="font-display mt-1 text-2xl">${PRICE_PER_STUDENT} per student per year</h2>
          <label className="mt-5 grid gap-1.5 text-sm font-bold">
            Students who need the course
            <input className="input" type="number" min={1} step={10} value={seats} onChange={(e) => setSeats(Math.max(1, Number(e.target.value) || 1))} />
          </label>
          <div className="card-2 mt-4 p-3.5">
            <p className="text-sm font-bold text-muted">Per year</p>
            <p className="font-display mt-1 text-2xl text-teal">{money(seats * PRICE_PER_STUDENT)}</p>
          </div>
        </section>
      </div>

      <section className="card teal-wash mt-6 mb-16 grid gap-6 p-6 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Kicker>Request a license</Kicker>
          <h2 className="font-display mt-1 text-2xl">Bring the course to every school.</h2>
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
            <input className="input" value={district} onChange={(e) => setDistrict(e.target.value)} placeholder="District" />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-bold">
              Students
              <input className="input" type="number" min={1} value={seats} onChange={(e) => setSeats(Math.max(1, Number(e.target.value) || 1))} />
            </label>
            <label className="grid gap-1.5 text-sm font-bold">
              Your name and role
              <input className="input" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Name, role" />
            </label>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" className="btn btn-primary" disabled={!district.trim() || !contact.trim()}>
              Request a license
            </button>
            {sent ? <span className="pop-in text-sm font-bold text-teal">Saved to this preview. Nothing is sent.</span> : null}
          </div>
        </form>
      </section>
    </Shell>
  );
}
