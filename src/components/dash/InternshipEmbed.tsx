import { Icon } from "./Icon";

type View = "student" | "parent" | "employer" | "school";

/** The FinStack IQ Internship Dashboard (public/get-hired/index.html), embedded as the Get Hired job board. */
export function InternshipEmbed({ view, height = 1500 }: { view: View; height?: number }) {
  const src = `/get-hired/index.html#${view}`;
  return (
    <section className="card" aria-labelledby="ib-h" style={{ overflow: "hidden" }}>
      <div className="card__head">
        <div className="stack-y" style={{ gap: 4 }}>
          <span className="eyebrow">Internships · Summer 2027 pilot · SF and Oakland</span>
          <h2 id="ib-h">Internship dashboard</h2>
        </div>
        <a className="btn btn--secondary btn--sm" href={src} target="_blank" rel="noreferrer">
          <Icon name="link" size={16} />
          Open full screen
        </a>
      </div>
      <iframe
        title="FinStack IQ Internship Dashboard"
        src={src}
        style={{ display: "block", width: "100%", height, border: 0, background: "#fff" }}
        loading="lazy"
      />
    </section>
  );
}
