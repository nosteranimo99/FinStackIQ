"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Video } from "@/lib/site/grades";
import {
  ACCOUNTS, COIN_NAME, COIN_OPTS, COIN_Q, PAY_Q, ROOM, THINGS, acctNet, centArt, coinsRow, jarArt, kiteArt,
  type K8Lesson, type Opt, type Q, type Step,
} from "@/lib/site/k8lessons";
import { useK8 } from "@/lib/site/k8store";
import { Clip } from "./BandParts";

const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
const usd2 = (n: number) => "$" + (Number.isInteger(n) ? n : n.toFixed(2));
const Art = ({ label, svg, box = "0 0 640 360", cls = "k8-art" }: { label: string; svg: string; box?: string; cls?: string }) => (
  <svg className={cls} viewBox={box} role="img" aria-label={label} dangerouslySetInnerHTML={{ __html: svg }} />
);
const Fb = ({ tone, children }: { tone?: "ok" | "no"; children: React.ReactNode }) => (
  <p className={`k8-fb${tone ? ` is-${tone}` : ""}`} role="status">{children}</p>
);

/* ---------- one question with feedback ---------- */
function Ask({ opts, right, why, onFirst }: { opts: string[]; right: number; why: (i: number, ok: boolean) => string; onFirst?: (ok: boolean) => void }) {
  const [pick, setPick] = useState<number | null>(null);
  const first = useRef(true);
  return (
    <>
      <div className="mz-opts">
        {opts.map((o, i) => (
          <button
            key={o}
            type="button"
            className={`opt${pick === i ? (i === right ? " is-right" : " is-wrong") : ""}`}
            aria-pressed={pick === i}
            onClick={() => {
              if (first.current) { first.current = false; onFirst?.(i === right); }
              setPick(i);
            }}
          >
            {o}
          </button>
        ))}
      </div>
      {pick != null && <Fb tone={pick === right ? "ok" : "no"}>{why(pick, pick === right)}</Fb>}
    </>
  );
}

/* ---------- activities ---------- */
function Story({ pages }: { pages: [string, string][] }) {
  const [p, setP] = useState(0);
  return (
    <>
      <Art label={pages[p][0]} svg={pages[p][1]} />
      <p className="k8-cap">{pages[p][0]}</p>
      <div className="row k8-row">
        <button type="button" className="btn btn--secondary" disabled={p === 0} onClick={() => setP(p - 1)}>Page back</button>
        <b className="num">{p + 1} of {pages.length}</b>
        <button type="button" className="btn btn--primary" disabled={p === pages.length - 1} onClick={() => setP(p + 1)}>Turn the page</button>
      </div>
    </>
  );
}

function Sort() {
  const [i, setI] = useState(0);
  const [msg, setMsg] = useState<[boolean, string] | null>(null);
  if (i >= THINGS.length)
    return (
      <>
        <h2>You sorted them all!</h2>
        <p className="k8-lead">Needs come first. Wants are fun, and we can stack coins for them.</p>
        <div className="row k8-row"><button type="button" className="btn btn--secondary" onClick={() => { setI(0); setMsg(null); }}>Play again</button></div>
      </>
    );
  const [name, need, why, art] = THINGS[i];
  const pick = (n: boolean) => setMsg(n === need ? [true, why] : [false, "Hmm, think again. Must we have it, or is it nice to have?"]);
  return (
    <>
      <h2>Is {name} a need or a want?</h2>
      <p className="k8-lead">A need is something we must have. A want is something nice to have.</p>
      <Art label={name} svg={art} box="0 0 200 200" cls="k8-thing" />
      <div className="k8-two-btn">
        <button type="button" className="btn btn--primary btn--lg" onClick={() => pick(true)}>Need</button>
        <button type="button" className="btn btn--secondary btn--lg" onClick={() => pick(false)}>Want</button>
      </div>
      {msg && <Fb tone={msg[0] ? "ok" : "no"}>{msg[1]}</Fb>}
      {msg?.[0] && (
        <div className="row k8-row"><button type="button" className="btn btn--secondary" onClick={() => { setI(i + 1); setMsg(null); }}>Next picture</button></div>
      )}
    </>
  );
}

const newJar = () => ({ hand: 4, stack: 0, spend: 0, week: 1, w: 0 });
function Jars() {
  const G = 6;
  const [j, setJ] = useState(newJar);
  const won = j.stack >= G;
  const msg = won
    ? `You have ${j.stack} coins. You can buy the kite! It took you ${j.week} ${j.week === 1 ? "week" : "weeks"}.`
    : j.hand
      ? `Week ${j.week}. You have ${j.hand} ${j.hand === 1 ? "coin" : "coins"} to place.`
      : j.w
        ? `You stacked ${j.w} this week. You need ${G - j.stack} more.`
        : "No coins stacked this week. The kite is still waiting!";
  const art =
    ROOM + jarArt(70, 80, j.stack, "#10B981", 1.35) + jarArt(270, 80, j.spend, "#ffc857", 1.35) + kiteArt(540, 110, won ? 1.15 : 0.8) + coinsRow(j.hand, 232, 34) +
    `<text x="137" y="280" font-size="26" font-weight="800" text-anchor="middle" fill="#fff">Stack: ${j.stack}</text><text x="337" y="280" font-size="26" font-weight="800" text-anchor="middle" fill="#fff">Spend: ${j.spend}</text>`;
  return (
    <>
      <h2>Stack {G} coins for the kite</h2>
      <p className="k8-lead">Put each coin in a jar. Spend coins are used up every week. Stack coins stay!</p>
      <Art label={`Stack jar has ${j.stack} coins. Spend jar has ${j.spend} coins.`} svg={art} box="0 0 640 300" />
      <Fb tone={won ? "ok" : undefined}>{msg}</Fb>
      <div className="row k8-row">
        {won ? (
          <button type="button" className="btn btn--primary" onClick={() => setJ(newJar())}>Play again</button>
        ) : j.hand ? (
          <>
            <button type="button" className="btn btn--primary" onClick={() => setJ({ ...j, hand: j.hand - 1, stack: j.stack + 1, w: j.w + 1 })}>Put 1 in Stack</button>
            <button type="button" className="btn btn--secondary" onClick={() => setJ({ ...j, hand: j.hand - 1, spend: j.spend + 1 })}>Put 1 in Spend</button>
          </>
        ) : (
          <button type="button" className="btn btn--primary" onClick={() => setJ({ ...j, week: j.week + 1, hand: 4, spend: 0, w: 0 })}>Next week: 4 more coins</button>
        )}
        {!won && (j.week > 1 || j.hand < 4) && <button type="button" className="btn btn--quiet" onClick={() => setJ(newJar())}>Start over</button>}
      </div>
    </>
  );
}

const cents = (n: number) => `${n} ${n === 1 ? "cent" : "cents"}`;
function Coins() {
  const [n, setN] = useState(0);
  const [msg, setMsg] = useState<[boolean, string] | null>(null);
  if (n >= COIN_Q.length)
    return (
      <>
        <h2>You know your coins!</h2>
        <p className="k8-lead">A bigger coin isn’t always worth more. Look at the coin, not just the size.</p>
        <div className="row k8-row"><button type="button" className="btn btn--secondary" onClick={() => { setN(0); setMsg(null); }}>Play again</button></div>
      </>
    );
  const c = COIN_Q[n];
  const v = c.reduce((a, b) => a + b, 0);
  const w = c.length * 110 + 60;
  const opts = v === 10 && c.length > 1 ? [2, 10, 20] : COIN_OPTS[v];
  return (
    <>
      <h2>How many cents?</h2>
      <p className="k8-lead">{c.length > 1 ? "Add the coins together." : "What is this coin worth?"}</p>
      <svg className="k8-thing k8-thing--wide" viewBox={`0 0 ${w} 150`} role="img" aria-label={c.map((x) => COIN_NAME[x]).join(" and ")} style={{ maxWidth: w * 1.4 }}
        dangerouslySetInnerHTML={{ __html: c.map((x, i) => centArt(x, 85 + i * 110, 72, 1.75)).join("") }} />
      <div className="k8-three-btn">
        {opts.map((o) => (
          <button key={o} type="button" className="btn btn--secondary btn--lg"
            onClick={() => setMsg(o === v
              ? [true, c.length > 1 ? `Yes! ${c.join(" and ")} make ${v}.` : `Yes! A ${COIN_NAME[v]} is ${cents(v)}.`]
              : [false, c.length > 1 ? "Start with the coin worth the most, then count up." : "Look for the number on the coin, then try again."])}>
            {cents(o)}
          </button>
        ))}
      </div>
      {msg && <Fb tone={msg[0] ? "ok" : "no"}>{msg[1]}</Fb>}
      {msg?.[0] && <div className="row k8-row"><button type="button" className="btn btn--primary" onClick={() => { setN(n + 1); setMsg(null); }}>Next coin</button></div>}
    </>
  );
}

function Pay() {
  const [i, setI] = useState(0);
  const [tray, setTray] = useState<number[]>([]);
  if (i >= PAY_Q.length)
    return (
      <>
        <h2>All paid!</h2>
        <p className="k8-lead">You counted out just the right amount, every time.</p>
        <div className="row k8-row"><button type="button" className="btn btn--secondary" onClick={() => { setI(0); setTray([]); }}>Play again</button></div>
      </>
    );
  const [name, price] = PAY_Q[i];
  const s = tray.reduce((a, b) => a + b, 0);
  const won = s === price;
  const msg = won ? `Just right! ${tray.join(" and ")} make ${price}.` : s > price ? `That’s ${cents(s)}. It’s too much! Take one back.` : s ? `You have ${cents(s)}. You need ${price - s} more.` : "Tap a coin to start.";
  return (
    <>
      <h2>Pay {price} cents for {name}</h2>
      <p className="k8-lead">Tap the coins. Make just the right amount.</p>
      <Art label={`Your coins: ${tray.length ? tray.join(", ") : "none yet"}`} box="0 0 640 170" cls="k8-art k8-art--tray"
        svg={'<path fill="#12567d" d="M0 0h640v170H0z"/>' + tray.map((v, k) => centArt(v, 58 + (k % 9) * 65, (tray.length > 9 ? 48 : 84) + Math.floor(k / 9) * 74, 1.05)).join("")} />
      <Fb tone={won ? "ok" : s > price ? "no" : undefined}>{msg}</Fb>
      {won ? (
        <div className="row k8-row"><button type="button" className="btn btn--primary" onClick={() => { setI(i + 1); setTray([]); }}>Next</button></div>
      ) : (
        <>
          <div className="k8-three-btn">
            {[10, 5, 1].map((v) => (
              <button key={v} type="button" className="btn btn--secondary btn--lg k8-coin-btn" disabled={tray.length > 17} aria-label={`Add a ${COIN_NAME[v]}`} onClick={() => setTray([...tray, v])}>
                <svg viewBox="-34 -34 68 72" width="46" aria-hidden="true" dangerouslySetInnerHTML={{ __html: centArt(v, 0, 0, 1) }} />
                {COIN_NAME[v]}
              </button>
            ))}
          </div>
          <div className="row k8-row"><button type="button" className="btn btn--quiet" disabled={!tray.length} onClick={() => setTray(tray.slice(0, -1))}>Take one back</button></div>
        </>
      )}
    </>
  );
}

function Plan() {
  const P = 16, G = 48, N = 4;
  const [pl, setPl] = useState([6, 4, 6]);
  const names = ["Stack for the skateboard", "Needs", "Wants"];
  const hints = [`Goal: $${G}`, `Bus fare and supplies, at least $${N}`, "Snacks, games and fun"];
  const [a, b, c] = pl;
  const left = P - (a + b + c);
  let tone: "ok" | "no" | undefined, msg: string;
  if (left > 0) msg = `$${left} still needs a job.`;
  else if (left < 0) { msg = `That’s $${-left} more than he earns. Take some away.`; tone = "no"; }
  else if (b < N) { msg = `Needs come up short. He needs $${N} for bus fare and supplies.`; tone = "no"; }
  else { tone = "ok"; msg = a === 8 && b === 4 ? "The plan works, and it’s Stack First: half, a quarter and a quarter." : `The plan works. All $${P} has a job.`; }
  const w = a ? Math.ceil(G / a) : 0;
  const bump = (k: number, d: number) => setPl(pl.map((v, i) => (i === k ? Math.max(0, Math.min(P, v + d)) : v)));
  return (
    <>
      <h2>Give every dollar a job</h2>
      <p className="k8-lead">Marcus earns $16 a week. Change the plan and see when he gets the skateboard.</p>
      <div className="k8-two">
        <div className="stack-y" style={{ gap: 10 }}>
          {names.map((t, i) => (
            <div key={t} className="k8-step">
              <div><b>{t}</b><small>{hints[i]}</small></div>
              <div>
                <button type="button" aria-label={`Less for ${t}`} onClick={() => bump(i, -1)}>−</button>
                <output>${pl[i]}</output>
                <button type="button" aria-label={`More for ${t}`} onClick={() => bump(i, 1)}>+</button>
              </div>
            </div>
          ))}
          <Fb tone={tone}>{msg}</Fb>
          <div className="row"><button type="button" className="btn btn--primary" onClick={() => setPl([8, 4, 4])}>Use Stack First</button></div>
        </div>
        <div>
          {a ? (
            <>
              <p className="k8-big">{w} {w === 1 ? "week" : "weeks"}</p>
              <p className="muted">to reach ${G}, stacking ${a} a week</p>
              <div className="k8-bars">
                {Array.from({ length: Math.min(w, 12) }, (_, i) => {
                  const v = Math.min(G, a * (i + 1));
                  return <div key={i}><span>Week {i + 1}</span><i><b style={{ width: `${(v / G) * 100}%` }} /></i><span>${v}</span></div>;
                })}
              </div>
              {w > 12 && <p className="small muted">…and {w - 12} more weeks to go.</p>}
            </>
          ) : (
            <>
              <p className="k8-big">No skateboard</p>
              <p className="muted">With $0 stacked, the goal never gets closer.</p>
            </>
          )}
        </div>
      </div>
    </>
  );
}

function Biz() {
  const C = { c: 2, d: 18, p: [3, 9], m: 12, g: 60, b: 24, x: 45 };
  const [price, setPrice] = useState(3);
  const [pots, setPots] = useState(10);
  const want = Math.max(0, C.d - 2 * price), sold = Math.min(want, pots), rev = sold * price, exp = pots * C.c, profit = rev - exp;
  const weeks = profit > 0 ? Math.ceil(C.g / (profit / 2)) : 0;
  const extra = profit === C.b ? "That’s the most profit you can make here!" : pots > want && want ? `${pots - want} ${pots - want === 1 ? "pot was" : "pots were"} left over.` : want > pots ? `${want - pots} more ${want - pots === 1 ? "person" : "people"} wanted one.` : "";
  return (
    <>
      <h2>Run Kai’s stand for a day</h2>
      <p className="k8-lead">Each pot costs $2 to make. Find a plan that reaches the $60 guitar the fastest.</p>
      <div className="k8-two">
        <div className="stack-y" style={{ gap: 10 }}>
          <label className="k8-range">Price for each pot<output>${price}</output>
            <input type="range" min={C.p[0]} max={C.p[1]} value={price} onChange={(e) => setPrice(+e.target.value)} />
          </label>
          <label className="k8-range">Pots to make<output>{pots}</output>
            <input type="range" min={1} max={C.m} value={pots} onChange={(e) => setPots(+e.target.value)} />
          </label>
          <dl className="k8-sum" role="status">
            {[["People who want one", want], ["Pots sold", sold], ["Money in (revenue)", "$" + rev], ["Supplies (expenses)", "−$" + exp]].map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
        <div>
          <p className={`k8-big${profit < 0 ? " is-neg" : ""}`}>{profit < 0 ? "−" : ""}${Math.abs(profit)}</p>
          <p className="muted">{profit > 0 ? "profit" : profit < 0 ? "loss. Kai spent more than he made." : "profit. Kai broke even."}</p>
          <div className="k8-bars">
            {([["Money in", rev, "var(--brand-blue)"], ["Expenses", exp, "var(--ink-3)"], ["Profit", Math.max(0, profit), "var(--brand-green)"]] as const).map(([t, v, col]) => (
              <div key={t}><span>{t}</span><i><b style={{ width: `${Math.min(100, (v / C.x) * 100)}%`, background: col }} /></i><span>${v}</span></div>
            ))}
          </div>
          <Fb tone={profit === C.b ? "ok" : undefined}>
            {profit > 0 ? `Stack half, ${usd2(profit / 2)} a week, and the guitar takes ${weeks} ${weeks === 1 ? "week" : "weeks"}.` : "Try a different price, or make fewer pots."} {extra}
          </Fb>
        </div>
      </div>
      <p className="small muted">How many people buy at each price is made up for this game. Always sell with an adult’s help.</p>
    </>
  );
}

const fv = (p: number, y: number, r: number) => (r ? (p * (Math.pow(1 + r / 12, 12 * y) - 1)) / (r / 12) : p * 12 * y);
function Grow() {
  const [p, setP] = useState(20);
  const [y, setY] = useState(25);
  const [drop, setDrop] = useState(false);
  const R: [string, number, string][] = [["Put in a jar", 0, "#64748B"], ["Savings account", 0.04, "#10B981"], ["Index fund", 0.1, "#2563EB"]];
  const end = R.map(([, r], i) => fv(p, y, r) * (i === 2 && drop ? 0.7 : 1));
  const W = 520, H = 320, B = H - 30, T = 24, mx = fv(p, y, 0.1) * 1.05;
  const X = (t: number) => 8 + (t / y) * (W - 16), Y = (v: number) => B - (v / mx) * (B - T);
  const pts = (r: number, d: boolean) => {
    const a: string[] = [];
    for (let i = 0; i <= 60; i++) { const t = (y * i) / 60; a.push(`${X(t).toFixed(1)} ${Y(fv(p, t, r)).toFixed(1)}`); }
    if (d) a.push(`${X(y).toFixed(1)} ${Y(fv(p, y, r) * 0.7).toFixed(1)}`);
    return "M" + a.join("L");
  };
  return (
    <>
      <h2>What can time do to ${p} a month?</h2>
      <p className="k8-lead">Move one slider at a time. Watch which line bends up.</p>
      <div className="k8-two">
        <div className="stack-y" style={{ gap: 10 }}>
          <label className="k8-range">Stack each month<output>${p}</output>
            <input type="range" min={5} max={100} step={5} value={p} onChange={(e) => setP(+e.target.value)} />
          </label>
          <label className="k8-range">Years<output>{y}</output>
            <input type="range" min={1} max={40} value={y} onChange={(e) => setY(+e.target.value)} />
          </label>
          <label className="row small"><input type="checkbox" checked={drop} onChange={(e) => setDrop(e.target.checked)} /> Show a 30% market drop at the very end</label>
          <dl className="k8-sum" role="status">
            <div><dt>Money put in</dt><dd>{usd(p * 12 * y)}</dd></div>
            {R.map(([t, , col], i) => (
              <div key={t}><dt><i className="k8-dot" style={{ background: col }} />{t}{i === 2 && drop ? ", after the drop" : ""}</dt><dd>{usd(end[i])}</dd></div>
            ))}
          </dl>
        </div>
        <svg className="k8-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Growth over time for jar, savings and index fund">
          <path d={`${pts(0.1, false)}L${X(y)} ${B}L8 ${B}z`} fill="#2563EB" opacity=".1" />
          <path d={`M8 ${B}H${W - 8}`} stroke="#CBD5E1" strokeWidth="2" />
          {[2, 1, 0].map((i) => <path key={i} d={pts(R[i][1], i === 2 && drop)} fill="none" stroke={R[i][2]} strokeWidth="4" strokeLinejoin="round" />)}
          <g fill="#475569" fontSize="13" fontWeight="600">
            <text x="8" y={H - 8}>Start</text>
            <text x={W - 8} y={H - 8} textAnchor="end">Year {y}</text>
            <text x="8" y="16">Top of chart: {usd(mx)}</text>
          </g>
        </svg>
      </div>
      <p className="small muted">Example rates, not promises: savings earns 4% a year and the index fund averages 10% a year, added monthly. Real rates change, and real investments go up and down. This is for learning, not investment advice.</p>
    </>
  );
}

function Acct() {
  const [bal, setBal] = useState(200);
  const [atm, setAtm] = useState(2);
  const N = ACCOUNTS.map((a) => acctNet(a, bal, atm));
  const best = Math.max(...N), mx = Math.max(20, ...N.map(Math.abs));
  const winners = ACCOUNTS.filter((_, i) => N[i] === best).map((a) => a.n);
  return (
    <>
      <h2>Which account costs least?</h2>
      <p className="k8-lead">Set the saver’s habits. Then find a saver who should pick each account.</p>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th scope="col">Account</th><th scope="col">Monthly fee</th><th scope="col">Other bank’s ATM</th><th scope="col">Interest</th></tr></thead>
          <tbody>
            {ACCOUNTS.map((a) => (
              <tr key={a.n}><th scope="row">{a.n}<div className="small muted">{a.d}</div></th><td>{a.ft}</td><td>{a.a ? `$${a.a} each` : "$0"}</td><td>{a.r}% a year</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="k8-two">
        <div className="stack-y" style={{ gap: 10 }}>
          <label className="k8-range">Money kept in the account<output>${bal}</output>
            <input type="range" min={50} max={600} step={50} value={bal} onChange={(e) => setBal(+e.target.value)} />
          </label>
          <label className="k8-range">Other banks’ ATMs each month<output>{atm}</output>
            <input type="range" min={0} max={6} value={atm} onChange={(e) => setAtm(+e.target.value)} />
          </label>
        </div>
        <div role="status">
          <div className="k8-bars k8-bars--acct">
            {ACCOUNTS.map((a, i) => (
              <div key={a.n} className={N[i] === best ? "is-best" : undefined}>
                <span>{a.n}</span>
                <i><b style={{ width: `${(Math.abs(N[i]) / mx) * 100}%`, background: N[i] < 0 ? "var(--ink-3)" : "var(--brand-green)" }} /></i>
                <span>{N[i] < 0 ? "−" : "+"}{usd2(Math.abs(N[i]))}</span>
              </div>
            ))}
          </div>
          <Fb tone="ok">{winners.join(" and ")} {winners.length > 1 ? "tie" : "is best"} for this saver after one year.</Fb>
        </div>
      </div>
      <p className="small muted">These three accounts are made up. Real fees and rates change, so always read the fee list. This is for learning, not advice about any bank.</p>
    </>
  );
}

function Decide({ s, o }: { s: string; o: Opt[] }) {
  const [pick, setPick] = useState<number | null>(null);
  return (
    <>
      <h2>What would you do?</h2>
      <p className="k8-lead">{s}</p>
      <div className="mz-opts">
        {o.map(([t], i) => <button key={t} type="button" className="opt" aria-pressed={pick === i} onClick={() => setPick(i)}>{t}</button>)}
      </div>
      {pick != null && <Fb tone={o[pick][1] ? "ok" : undefined}>{o[pick][2]}</Fb>}
    </>
  );
}

function Check({ q, onScore }: { q: Q[]; onScore: (pct: number) => void }) {
  const [first, setFirst] = useState<Record<number, boolean>>({});
  const n = Object.keys(first).length, c = Object.values(first).filter(Boolean).length;
  return (
    <>
      <h2>Check what you know</h2>
      <p className="k8-lead">Your first answer counts. Then you can try again to learn more.</p>
      {q.map(([text, opts, right, why], i) => (
        <div key={text} className="k8-q">
          <h3>{text}</h3>
          <Ask opts={opts} right={right} why={(_, ok) => (ok ? `Yes! ${why}` : "Not quite. Try another answer.")}
            onFirst={(ok) => { const f = { ...first, [i]: ok }; setFirst(f); if (Object.keys(f).length === q.length) onScore(Math.round((Object.values(f).filter(Boolean).length / q.length) * 100)); }} />
        </div>
      ))}
      {n > 0 && <Fb>First tries: {c} right of {n} answered.</Fb>}
    </>
  );
}

function Team({ d }: { d: Extract<Step, { k: "team" }> }) {
  const [show, setShow] = useState(false);
  return (
    <>
      <h2>{d.h}</h2>
      <p className="k8-lead">{d.s}</p>
      <ol className="k8-ol">{d.o.map((x) => <li key={x}>{x}</li>)}</ol>
      {d.roles && (
        <>
          <h3>Pick a role</h3>
          <div className="k8-roles">{d.roles.map(([a, b]) => <div key={a}><b>{a}</b><span>{b}</span></div>)}</div>
        </>
      )}
      <div className="row k8-row"><button type="button" className="btn btn--secondary" aria-expanded={show} onClick={() => setShow(!show)}>{show ? "Hide the math" : "Show the math"}</button></div>
      {show && <Fb tone="ok">{d.a}</Fb>}
    </>
  );
}

function Draw({ h, p }: { h: string; p: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const COLORS: [string, string][] = [["Red", "#f2384a"], ["Yellow", "#f0a800"], ["Green", "#10B981"], ["Blue", "#2563EB"], ["Brown", "#7d4a2d"], ["Black", "#0E1116"]];
  const [col, setCol] = useState(COLORS[3][1]);
  const on = useRef(false);
  useEffect(() => {
    const v = ref.current!;
    const r = v.getBoundingClientRect(), k = Math.min(2, window.devicePixelRatio || 1);
    v.width = r.width * k; v.height = r.height * k;
  }, []);
  const at = (e: React.PointerEvent) => {
    const v = ref.current!, b = v.getBoundingClientRect(), k = v.width / b.width;
    return [(e.clientX - b.left) * k, (e.clientY - b.top) * k] as const;
  };
  return (
    <>
      <h2>{h}</h2>
      <p className="k8-lead">{p}</p>
      <canvas ref={ref} className="k8-canvas" aria-label="Drawing space"
        onPointerDown={(e) => {
          const v = ref.current!, g = v.getContext("2d")!;
          on.current = true; v.setPointerCapture(e.pointerId);
          g.lineCap = g.lineJoin = "round"; g.strokeStyle = col; g.lineWidth = 9 * (v.width / v.getBoundingClientRect().width);
          const [x, y] = at(e); g.beginPath(); g.moveTo(x, y); g.lineTo(x, y); g.stroke();
        }}
        onPointerMove={(e) => { if (on.current) { const g = ref.current!.getContext("2d")!; const [x, y] = at(e); g.lineTo(x, y); g.stroke(); } }}
        onPointerUp={() => { on.current = false; }} onPointerCancel={() => { on.current = false; }} />
      <div className="row k8-row" style={{ flexWrap: "wrap" }}>
        {COLORS.map(([n, c]) => <button key={n} type="button" className="k8-sw" aria-label={n} aria-pressed={col === c} style={{ background: c }} onClick={() => setCol(c)} />)}
        <button type="button" className="btn btn--quiet" onClick={() => { const v = ref.current!; v.getContext("2d")!.clearRect(0, 0, v.width, v.height); }}>Clear</button>
      </div>
    </>
  );
}

/* ---------- Read to me (grades K–5): the browser reads the words on the screen aloud ---------- */
/** "$16" is spoken "16 dollars", "$2.50" is "2 dollars and 50 cents". */
export const speakable = (t: string) =>
  t
    .replace(/[−-]\$/g, "minus $")
    .replace(/\$(\d[\d,]*)(?:\.(\d\d))?/g, (_, d: string, c?: string) => {
      const n = d.replace(/,/g, "");
      const dollars = `${n} ${n === "1" ? "dollar" : "dollars"}`;
      return c && c !== "00" ? `${dollars} and ${+c} ${+c === 1 ? "cent" : "cents"}` : dollars;
    })
    .replace(/(\d)%/g, "$1 percent");

const READ = "h2, h3, legend, p, li, dt, dd, label.k8-lead, .k8-step b, .k8-step small, button.opt, .k8-two-btn button, .k8-three-btn button";
function ReadToMe({ band }: { band: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    return () => { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); };
  }, []);
  if (band !== "k-2" && band !== "3-5") return null;
  const toggle = () => {
    if (!("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;
    if (on) { synth.cancel(); setOn(false); return; }
    const stage = ref.current?.closest(".k8-stage");
    if (!stage) return;
    const parts = Array.from(stage.querySelectorAll<HTMLElement>(READ))
      .filter((el) => !el.closest("[data-noread]") && !el.parentElement?.closest("p, li, dd"))
      .map((el) => (el.textContent ?? "").trim())
      .filter(Boolean)
      .map((t) => (/[.!?:]$/.test(t) ? t : t + "."));
    const u = new SpeechSynthesisUtterance(speakable(parts.join(" ")));
    u.lang = "en-US";
    u.rate = 0.9;
    u.onend = u.onerror = () => setOn(false);
    synth.cancel();
    synth.speak(u);
    setOn(true);
  };
  return (
    <div className="k8-read" data-noread>
      <button ref={ref} type="button" className="btn btn--secondary" aria-pressed={on} onClick={toggle}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 5 6 9H3v6h3l5 4z" />{!on && <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" />}
        </svg>
        {on ? "Stop reading" : "Read to me"}
      </button>
    </div>
  );
}

/* ---------- pre- and post-test ---------- */
const HABIT = ["Not yet", "Sometimes", "A lot"];
export function K8Test({ lesson, when, onDone }: { lesson: K8Lesson; when: "pre" | "post"; onDone: (pct: number, habits: number[]) => void }) {
  const { q, h } = lesson.test;
  const [ans, setAns] = useState<Record<number, number>>({});
  const [hab, setHab] = useState<Record<number, number>>({});
  const ready = Object.keys(ans).length === q.length && Object.keys(hab).length === h.length;
  return (
    <div className="k8-stage">
      <ReadToMe band={lesson.band} />
      <span className="eyebrow">{when === "pre" ? "Before the lesson" : "After the lesson"} · {q.length} questions</span>
      <h2>{when === "pre" ? "Pre-test" : "Post-test"}: {lesson.title}</h2>
      <p className="k8-lead">{when === "pre" ? "Show what you know now. It’s OK not to know yet!" : "Same questions as before. See how much you grew."}</p>
      {q.map(([text, opts], i) => (
        <fieldset key={text} className="k8-q">
          <legend>{i + 1}. {text}</legend>
          <div className="mz-opts">
            {opts.map((o, k) => <button key={o} type="button" className="opt" aria-pressed={ans[i] === k} onClick={() => setAns({ ...ans, [i]: k })}>{o}</button>)}
          </div>
        </fieldset>
      ))}
      <h3>About you</h3>
      <p className="small muted">These don’t change your score.</p>
      {h.map((text, i) => (
        <fieldset key={text} className="k8-q k8-habit">
          <legend>{text}</legend>
          <div className="segmented" role="group">
            {HABIT.map((o, k) => <button key={o} type="button" aria-pressed={hab[i] === k} onClick={() => setHab({ ...hab, [i]: k })}>{o}</button>)}
          </div>
        </fieldset>
      ))}
      <div className="row k8-row">
        <button type="button" className="btn btn--primary btn--lg" disabled={!ready}
          onClick={() => onDone(Math.round((q.filter((x, i) => ans[i] === x[2]).length / q.length) * 100), h.map((_, i) => hab[i]))}>
          {ready ? "Turn in my test" : "Answer every question to finish"}
        </button>
      </div>
    </div>
  );
}

/* ---------- the lesson player ---------- */
function Stage({ lesson, step, video, level, onScore }: { lesson: K8Lesson; step: Step; video?: Video; level: K8Level; onScore: (pct: number) => void }) {
  const text = useK8((s) => s.text[lesson.id] ?? "");
  const setText = useK8((s) => s.setText);
  switch (step.k) {
    case "goals":
      return (<><h2>What you’ll learn</h2><ul className="k8-ol">{lesson.guide.goal.map((g) => <li key={g}>{g}</li>)}</ul></>);
    case "story": return <Story pages={lesson.story!} />;
    case "video":
      return (<>{video && <div className="k8-video"><Clip v={video} label="Watch" /></div>}<Fb>{step.q}</Fb></>);
    case "sort": return <Sort />;
    case "jars": return <Jars />;
    case "coins": return <Coins />;
    case "pay": return <Pay />;
    case "read":
      return (<><h2>{step.h}</h2>{step.p.map((p) => <p key={p} className="k8-p">{p}</p>)}<Fb>{step.q}</Fb></>);
    case "learn":
      return (
        <>
          <h2>{step.h}</h2>
          <div className="k8-two">
            <dl className="k8-words">{step.words.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
            <div className="k8-note">
              <p>{step.note}</p>
              <div className="k8-split" aria-hidden="true"><span>Stack 50%</span><span>Needs 25%</span><span>Wants 25%</span></div>
            </div>
          </div>
        </>
      );
    case "plan": return <Plan />;
    case "biz": return <Biz />;
    case "grow": return <Grow />;
    case "acct": return <Acct />;
    case "decide": return <Decide s={step.s} o={step.o} />;
    case "check": return <Check key={level} q={level === "mover" || !step.lv ? step.q : step.lv[level]} onScore={onScore} />;
    case "team": return <Team d={step} />;
    case "move":
      return (
        <>
          <h2>My money move</h2>
          <label className="k8-lead" htmlFor="k8-mv">{step.q}</label>
          <textarea id="k8-mv" className="input" maxLength={600} value={text} onChange={(e) => setText(lesson.id, e.target.value)} />
          <p className="small muted">Saved only in this browser. Please don’t add last names.</p>
        </>
      );
    case "draw": return <Draw h={step.h} p={step.p} />;
  }
}

export type K8Level = "starter" | "mover" | "master";
const K8_LEVELS: [K8Level, string, string][] = [
  ["starter", "Money Starter", "Core ideas with simple numbers."],
  ["mover", "Money Mover", "Multi-step questions."],
  ["master", "Money Master", "Harder trade-offs and math."],
];

/** A K–8 lesson: pre-test, the clickable steps, then the post-test. Teachers preview the steps without the tests. */
export function K8LessonPlayer({ lesson, video, home, preview = false }: { lesson: K8Lesson; video?: Video; home: string; preview?: boolean }) {
  const saved = useK8((s) => s.step[lesson.id] ?? 0);
  const tests = useK8((s) => s.tests[lesson.id]);
  const check = useK8((s) => s.check[lesson.id]);
  const { setStep, saveTest, finish, setCheck } = useK8.getState();
  const [local, setLocal] = useState(0);
  const [post, setPost] = useState(false);
  const [level, setLevel] = useState<K8Level>("mover");
  const leveled = lesson.steps.some((x) => x.k === "check" && x.lv);
  const n = lesson.steps.length;
  const s = Math.min(preview ? local : saved, n);
  const go = (i: number) => { if (preview) setLocal(i); else setStep(lesson.id, i); document.getElementById("k8-top")?.scrollIntoView({ block: "start" }); };

  if (!preview && !tests?.pre) return <K8Test lesson={lesson} when="pre" onDone={(pct, habits) => { saveTest(lesson.id, "pre", { pct, habits }); document.getElementById("main")?.scrollIntoView(); }} />;
  if (!preview && post && !tests?.post) return <K8Test lesson={lesson} when="post" onDone={(pct, habits) => { saveTest(lesson.id, "post", { pct, habits }); setPost(false); }} />;

  return (
    <div id="k8-top" className="k8-player">
      {leveled && (
        <div className="k8-level">
          <span className="field__label">Pick your level</span>
          <div className="segmented" role="group" aria-label="Level">
            {K8_LEVELS.map(([id, name]) => (
              <button key={id} type="button" aria-pressed={level === id} onClick={() => setLevel(id)}>{name}</button>
            ))}
          </div>
          <span className="small muted">{K8_LEVELS.find((x) => x[0] === level)![2]} The level changes the Check questions.</span>
        </div>
      )}
      <nav className="k8-steps" aria-label="Lesson steps">
        {lesson.steps.map((x, i) => (
          <button key={x.label} type="button" aria-current={i === s ? "step" : undefined} className={i < s ? "is-done" : undefined} onClick={() => go(i)}>
            {x.label}
          </button>
        ))}
      </nav>
      <div className="k8-stage">
        <ReadToMe key={`read-${s}`} band={lesson.band} />
        {s < n ? (
          <Stage key={s} lesson={lesson} step={lesson.steps[s]} video={video} level={level} onScore={(p) => !preview && setCheck(lesson.id, p)} />
        ) : (
          <div className="k8-done">
            <h2>You finished the lesson!</h2>
            <p className="k8-lead">{!preview && check != null ? `First-try score: ${check}%. ` : ""}Now teach it to someone else. That’s how you know you’ve got it.</p>
            {!preview && tests?.pre && tests.post && (
              <div className="stat-row">
                <div className="stat-tile"><span className="stat-tile__label">Pre-test</span><span className="stat-tile__value">{tests.pre.pct}%</span></div>
                <div className="stat-tile"><span className="stat-tile__label">Post-test</span><span className="stat-tile__value">{tests.post.pct}%</span></div>
                <div className="stat-tile"><span className="stat-tile__label">Growth</span><span className="stat-tile__value">{tests.post.pct - tests.pre.pct >= 0 ? "+" : ""}{tests.post.pct - tests.pre.pct} points</span></div>
              </div>
            )}
            <div className="row k8-row" style={{ flexWrap: "wrap" }}>
              {!preview && !tests?.post && <button type="button" className="btn btn--primary" onClick={() => setPost(true)}>Take the post-test</button>}
              <button type="button" className="btn btn--secondary" onClick={() => go(0)}>Do it again</button>
              <Link className="btn btn--secondary" href={home}>{preview ? "Back to the full year" : "My home"}</Link>
            </div>
          </div>
        )}
      </div>
      {s < n && (
        <div className="k8-nav">
          <button type="button" className="btn btn--secondary" disabled={s === 0} onClick={() => go(s - 1)}>Back</button>
          <button type="button" className="btn btn--primary" onClick={() => { if (s === n - 1 && !preview) finish(lesson.id); go(s + 1); }}>
            {s === n - 1 ? "Finish" : `Next: ${lesson.steps[s + 1].label}`}
          </button>
        </div>
      )}
    </div>
  );
}
