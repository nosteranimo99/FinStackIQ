"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { PageHead, Shell } from "@/components/Shell";
import { ButtonLink, Empty, Kicker, LabelBadge, Loading, Meter, Monogram, Stat, StatusBadge, Tabs } from "@/components/ui";
import { LESSONS, labelFor, lessonById, topicById } from "@/lib/course";
import { useReady } from "@/lib/hooks";
import { BETA_WEEK, PRICE_PER_STUDENT, SAMPLE_CLASS, SAMPLE_STUDENTS } from "@/lib/sample";
import { ago, daysSince, decisionScore, masteryFromResults, pct, statusFor, weakestTopics, type Status } from "@/lib/scoring";
import { allClasses, useApp } from "@/lib/store";
import type { ClassRoom, DecisionLabel, TopicId } from "@/lib/types";

type Tab = "dashboard" | "course" | "classes" | "beta";

interface Row {
  id: string;
  name: string;
  status: Status;
  weekDone: number;
  weekAssigned: number;
  score: number | null;
  lastActiveDays: number;
  mastery: Partial<Record<TopicId, number>>;
  recent: { lessonId: string; daysAgo: number; label: DecisionLabel }[];
  next: string;
  live?: boolean;
}

const shortTopic = (id: TopicId) => (id === "other" ? "Renting and buying" : topicById(id).name);

export default function TeacherPage() {
  const ready = useReady();
  const [tab, setTab] = useState<Tab>("dashboard");
  const [code, setCode] = useState(SAMPLE_CLASS.code);
  const classes = useApp((s) => s.classes);
  const cls = allClasses(classes).find((c) => c.code === code) ?? SAMPLE_CLASS;

  if (!ready) {
    return (
      <Shell>
        <Loading />
      </Shell>
    );
  }

  return (
    <Shell>
      <PageHead
        kicker={`Teacher workspace · Week ${BETA_WEEK} of the beta preview`}
        title={cls.name}
        lead={`${cls.grade} · ${cls.school} · Class code ${cls.code}`}
        right={
          <label className="grid gap-1 text-xs font-bold text-muted">
            Class
            <select className="input min-w-56" value={code} onChange={(e) => setCode(e.target.value)}>
              {allClasses(classes).map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name} · {c.code}
                </option>
              ))}
            </select>
          </label>
        }
      />
      <Tabs
        tabs={[
          { id: "dashboard", label: "Dashboard" },
          { id: "course", label: "Course" },
          { id: "classes", label: "Classes" },
          { id: "beta", label: "Beta" },
        ]}
        value={tab}
        onChange={setTab}
      />
      <div className="mt-8 pb-16">
        {tab === "dashboard" ? <Dashboard cls={cls} /> : null}
        {tab === "course" ? <Course cls={cls} /> : null}
        {tab === "classes" ? (
          <Classes
            current={code}
            onSelect={(c) => {
              setCode(c);
              setTab("dashboard");
            }}
          />
        ) : null}
        {tab === "beta" ? <Beta /> : null}
      </div>
    </Shell>
  );
}

// ---------- Dashboard ----------

function useRows(cls: ClassRoom): Row[] {
  const student = useApp((s) => s.student);
  const results = useApp((s) => s.results);
  const assigned = useApp((s) => s.assigned[cls.code]) ?? [];

  const rows: Row[] = cls.seeded ? SAMPLE_STUDENTS.map((s) => ({ ...s, status: statusFor(s.score, s.lastActiveDays) })) : [];

  if (student && student.classCode === cls.code) {
    const all = Object.entries(results).sort((a, b) => b[1].t - a[1].t);
    const score = decisionScore(results);
    const lastActiveDays = daysSince(all.length ? all[0][1].t : student.joinedAt);
    const mastery = masteryFromResults(results);
    const weak = weakestTopics(mastery, 1)[0];
    const next =
      all.length === 0
        ? `${student.name} just joined and has not decided a scenario yet. Assign a lesson and the first score lands here.`
        : `${student.name} has decided ${all.length} scenario${all.length === 1 ? "" : "s"}${weak ? `. Weakest so far: ${shortTopic(weak.topic)} (${weak.score})` : ""}. ${
            score !== null && score < 50 ? "Two risky choices in a row is the moment for a two-minute check-in." : "The next assigned lesson is a good conversation starter."
          }`;
    rows.push({
      id: "you",
      name: `${student.name} (you)`,
      live: true,
      status: statusFor(score, lastActiveDays),
      weekDone: assigned.filter((id) => results[id]).length,
      weekAssigned: assigned.length,
      score,
      lastActiveDays,
      mastery,
      recent: all.slice(0, 3).map(([lessonId, r]) => ({ lessonId, daysAgo: daysSince(r.t), label: labelFor(r.score) })),
      next,
    });
  }
  return rows;
}

function Dashboard({ cls }: { cls: ClassRoom }) {
  const rows = useRows(cls);
  const [sel, setSel] = useState<string | null>(null);
  const selected = rows.find((r) => r.id === sel) ?? rows[0];

  if (rows.length === 0) {
    return (
      <Empty
        title="No students yet"
        body={`Share the class code ${cls.code}. Students appear here the moment they join, and every decision they make updates this page.`}
        action={<ButtonLink href="/student">Open the student view</ButtonLink>}
      />
    );
  }

  const attention = rows.filter((r) => r.status === "attention").length;
  const done = rows.reduce((a, r) => a + r.weekDone, 0);
  const total = rows.reduce((a, r) => a + r.weekAssigned, 0);
  const scored = rows.filter((r) => r.score !== null);
  const avg = scored.length ? Math.round(scored.reduce((a, r) => a + (r.score ?? 0), 0) / scored.length) : null;
  const activeToday = rows.filter((r) => r.lastActiveDays === 0).length;

  return (
    <div className="grid gap-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Needs attention" value={attention} sub={attention ? "Start here" : "Nobody today"} accent={attention > 0} />
        <Stat label="Scenarios done" value={`${pct(done, total)}%`} sub={`${done} of ${total} this week`} />
        <Stat label="Avg decision score" value={avg ?? "—"} sub={avg === null ? "No decisions yet" : labelFor(avg)} />
        <Stat label="Active today" value={`${activeToday}/${rows.length}`} sub="Students who decided something today" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <div className="card self-start overflow-x-auto">
          <table className="table w-full text-sm">
            <thead>
              <tr>
                <th>Student</th>
                <th>Status</th>
                <th>This week</th>
                <th>Score</th>
                <th>Last active</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className={`clickable ${selected?.id === r.id ? "selected" : ""}`} onClick={() => setSel(r.id)}>
                  <td>
                    <span className="flex items-center gap-2.5 font-semibold">
                      <Monogram name={r.name} size={28} tone={r.live ? "teal" : "purple"} />
                      {r.name}
                    </span>
                  </td>
                  <td>
                    <StatusBadge status={r.status} />
                  </td>
                  <td className="font-semibold">
                    {r.weekDone}/{r.weekAssigned}
                  </td>
                  <td className="font-extrabold">{r.score ?? "—"}</td>
                  <td className="text-muted">{ago(r.lastActiveDays)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {selected ? <StudentDetail row={selected} /> : null}
      </div>
    </div>
  );
}

function StudentDetail({ row }: { row: Row }) {
  const notes = useApp((s) => s.notes[row.id]) ?? [];
  const addNote = useApp((s) => s.addNote);
  const [draft, setDraft] = useState("");
  const weak = weakestTopics(row.mastery, 3);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    addNote(row.id, draft);
    setDraft("");
  };

  return (
    <aside className="card p-5 grid gap-5 self-start">
      <div className="flex items-center gap-3">
        <Monogram name={row.name} size={44} tone={row.live ? "teal" : "purple"} />
        <div className="flex-1">
          <p className="font-display text-xl">{row.name}</p>
          <p className="text-xs text-muted">Last active {ago(row.lastActiveDays).toLowerCase()}</p>
        </div>
        <StatusBadge status={row.status} />
      </div>

      <div>
        <div className="flex items-end justify-between">
          <p className="text-[0.68rem] font-extrabold tracking-[0.16em] uppercase text-muted">Decision score</p>
          <p className="font-display text-3xl leading-none">{row.score ?? "—"}</p>
        </div>
        <Meter value={row.score ?? 0} className="mt-2" />
      </div>

      <div>
        <p className="text-[0.68rem] font-extrabold tracking-[0.16em] uppercase text-muted">Topics to work on</p>
        {weak.length === 0 ? <p className="mt-2 text-sm text-faint">No decisions yet.</p> : null}
        <div className="mt-2 grid gap-2.5">
          {weak.map((w) => (
            <div key={w.topic}>
              <div className="flex justify-between text-sm">
                <span className="font-semibold">{shortTopic(w.topic)}</span>
                <span className="font-extrabold">{w.score}</span>
              </div>
              <Meter value={w.score} className="mt-1" animate={false} />
            </div>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[0.68rem] font-extrabold tracking-[0.16em] uppercase text-muted">Recent decisions</p>
        {row.recent.length === 0 ? <p className="mt-2 text-sm text-faint">Nothing yet.</p> : null}
        <ul className="mt-2 grid gap-2">
          {row.recent.map((d) => {
            const l = lessonById(d.lessonId);
            if (!l) return null;
            return (
              <li key={d.lessonId} className="card-2 flex items-center gap-3 p-3">
                <div className="min-w-0 flex-1">
                  <Link href={`/teacher/lessons/${l.id}`} className="block truncate text-sm font-semibold hover:underline">
                    {l.question}
                  </Link>
                  <p className="text-xs text-muted">
                    {topicById(l.topic).name} · {ago(d.daysAgo)}
                  </p>
                </div>
                <LabelBadge label={d.label} />
              </li>
            );
          })}
        </ul>
      </div>

      <div className="card-2 teal-wash p-4">
        <p className="text-[0.68rem] font-extrabold tracking-[0.16em] uppercase text-teal">Suggested next step</p>
        <p className="mt-1.5 text-sm leading-relaxed">{row.next}</p>
      </div>

      <form onSubmit={submit} className="grid gap-2">
        <label className="text-[0.68rem] font-extrabold tracking-[0.16em] uppercase text-muted" htmlFor={`note-${row.id}`}>
          Note a nudge
        </label>
        <textarea id={`note-${row.id}`} className="input" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Talked after class. Will retry the Banking lesson Thursday." />
        <button type="submit" className="btn btn-primary btn-sm justify-self-start" disabled={!draft.trim()}>
          Save note
        </button>
        {notes.length ? (
          <ul className="mt-2 grid gap-2">
            {[...notes].reverse().map((n) => (
              <li key={n.t} className="text-sm text-muted">
                <span className="text-xs text-faint">{new Date(n.t).toLocaleDateString("en-US", { month: "short", day: "numeric" })} · </span>
                {n.text}
              </li>
            ))}
          </ul>
        ) : null}
      </form>
    </aside>
  );
}

// ---------- Course ----------

function Course({ cls }: { cls: ClassRoom }) {
  const assigned = useApp((s) => s.assigned[cls.code]) ?? [];
  const toggle = useApp((s) => s.toggleAssigned);

  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl">The course</h2>
          <p className="mt-1 text-sm text-muted">Thirteen lessons for the thirteen subjects in Ed Code 51284.5. Every lesson is 45 minutes and the same shape, so any of them can be taught tomorrow.</p>
        </div>
        <p className="text-sm font-bold text-teal">
          {assigned.length} of {LESSONS.length} assigned to {cls.name}
        </p>
      </div>
      <ol className="mt-5 grid gap-2">
        {LESSONS.map((l) => {
          const t = topicById(l.topic);
          const on = assigned.includes(l.id);
          return (
            <li key={l.id} className={`card-2 flex flex-col gap-3 p-4 sm:flex-row sm:items-center ${on ? "teal-wash" : ""}`}>
              <span className="font-display w-8 text-2xl text-teal">{t.n}</span>
              <div className="min-w-0 flex-1">
                <p className="text-[0.68rem] font-extrabold tracking-[0.16em] uppercase text-muted">{t.name}</p>
                <Link href={`/teacher/lessons/${l.id}`} className="font-display text-lg hover:underline">
                  {l.title}
                </Link>
                <p className="text-sm text-muted">
                  {l.question} · {l.minutes} min
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button onClick={() => toggle(cls.code, l.id)} className={`btn btn-sm ${on ? "btn-primary" : "btn-outline"}`} aria-pressed={on}>
                  {on ? "Assigned" : "Assign"}
                </button>
                <ButtonLink href={`/teacher/lessons/${l.id}`} size="sm" variant="ghost">
                  Open
                </ButtonLink>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

// ---------- Classes ----------

function Classes({ current, onSelect }: { current: string; onSelect: (code: string) => void }) {
  const classes = useApp((s) => s.classes);
  const student = useApp((s) => s.student);
  const createClass = useApp((s) => s.createClass);
  const [name, setName] = useState("");
  const [school, setSchool] = useState("");
  const [grade, setGrade] = useState("Grade 11");
  const [created, setCreated] = useState<ClassRoom | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const room = createClass(name, school || "Your school", grade);
    setCreated(room);
    setName("");
    setSchool("");
  };

  const count = (c: ClassRoom) => (c.seeded ? SAMPLE_STUDENTS.length : 0) + (student?.classCode === c.code ? 1 : 0);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <h2 className="font-display text-2xl">Your classes</h2>
        <p className="mt-1 text-sm text-muted">Each class has a code. Students enter it once; no accounts to set up.</p>
        <ul className="mt-5 grid gap-2">
          {allClasses(classes).map((c) => (
            <li key={c.code} className={`card-2 flex flex-wrap items-center gap-4 p-4 ${c.code === current ? "teal-wash" : ""}`}>
              <div className="min-w-0 flex-1">
                <p className="font-display text-lg">{c.name}</p>
                <p className="text-sm text-muted">
                  {c.grade} · {c.school} · {count(c)} student{count(c) === 1 ? "" : "s"}
                  {c.seeded ? " · sample" : ""}
                </p>
              </div>
              <span className="font-display text-2xl tracking-[0.2em] text-teal">{c.code}</span>
              <button onClick={() => onSelect(c.code)} className="btn btn-ghost btn-sm">
                {c.code === current ? "Selected" : "Open"}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={submit} className="card grid gap-4 p-6 self-start">
        <div>
          <Kicker>New class</Kicker>
          <h2 className="font-display mt-1 text-2xl">Create a class</h2>
        </div>
        <label className="grid gap-1.5 text-sm font-bold">
          Class name
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Period 5 · Personal Finance" />
        </label>
        <label className="grid gap-1.5 text-sm font-bold">
          School
          <input className="input" value={school} onChange={(e) => setSchool(e.target.value)} placeholder="Your high school" />
        </label>
        <label className="grid gap-1.5 text-sm font-bold">
          Grade
          <select className="input" value={grade} onChange={(e) => setGrade(e.target.value)}>
            {["Grade 9", "Grade 10", "Grade 11", "Grade 12", "Mixed grades"].map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>
        <button type="submit" className="btn btn-primary" disabled={!name.trim()}>
          Create and get a code
        </button>
        {created ? (
          <div className="card-2 teal-wash p-4 pop-in">
            <p className="text-[0.68rem] font-extrabold tracking-[0.16em] uppercase text-teal">Class code</p>
            <p className="font-display mt-1 text-4xl tracking-[0.25em]">{created.code}</p>
            <p className="mt-2 text-sm text-muted">Write it on the board. Students join at the Student tab, and the dashboard fills in as they decide.</p>
            <button type="button" onClick={() => onSelect(created.code)} className="btn btn-outline btn-sm mt-3">
              Open {created.name}
            </button>
          </div>
        ) : null}
      </form>
    </div>
  );
}

// ---------- Beta ----------

function Beta() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="card p-6">
          <Kicker>Free for teachers</Kicker>
          <h2 className="font-display mt-2 text-2xl">The beta opens in early January 2027.</h2>
          <ul className="mt-4 grid gap-2 text-muted">
            <li>· The full 13-lesson course, every lesson ready to teach.</li>
            <li>· Class codes and this dashboard for your classes.</li>
            <li>· The coach for your students, in every scenario.</li>
          </ul>
          <p className="mt-5 text-sm text-muted">We will begin gathering your feedback in January, once you are testing the platform with your students.</p>
        </section>
        <section className="card teal-wash p-6">
          <Kicker>District license</Kicker>
          <h2 className="font-display mt-2 text-2xl">${PRICE_PER_STUDENT} per student per year unlocks the full platform.</h2>
          <ul className="mt-4 grid gap-2 text-muted">
            <li>· Every teacher and student in the district.</li>
            <li>· District-level reporting across schools.</li>
            <li>· Rostering, support and new features as they ship.</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href="/district">See the district view</ButtonLink>
          </div>
        </section>
      </div>
      <section className="card-2 p-6">
        <Kicker>How the free beta becomes a district</Kicker>
        <ol className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            ["1", "A teacher starts free", "Creates a class, assigns lessons, sees the dashboard fill in."],
            ["2", "The school notices", "Three or four teachers on the platform is a pipeline the district can see."],
            ["3", "The district licenses", "One yearly license per student covers every class, every school."],
          ].map(([n, t, b]) => (
            <li key={n} className="flex gap-3">
              <span className="font-display text-3xl text-teal leading-none">{n}</span>
              <div>
                <p className="font-semibold">{t}</p>
                <p className="mt-1 text-sm text-muted">{b}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
