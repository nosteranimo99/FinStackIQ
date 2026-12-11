import { VOCAB } from "@/lib/dash/vocab";
import { Icon } from "@/components/dash/Icon";

function Terms({ lessonId }: { lessonId: string }) {
  const terms = VOCAB[lessonId] ?? [];
  return (
    <dl className="vocab__list">
      {terms.map(([t, d]) => (
        <div key={t}>
          <dt>{t}</dt>
          <dd>{d}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Vocab row inside the teacher Materials panel, open by default. */
export function VocabMat({ lessonId }: { lessonId: string }) {
  const terms = VOCAB[lessonId];
  if (!terms) return null;
  return (
    <details className="mat vocab-mat" open style={{ borderBottom: "1px solid var(--line)" }}>
      <summary className="row" style={{ padding: "14px 20px", gap: 12 }}>
        <Icon name="doc" />
        <span style={{ flex: 1 }}>Vocab</span>
        <span className="num hint">{terms.length} terms</span>
      </summary>
      <div className="mat__body">
        <Terms lessonId={lessonId} />
      </div>
    </details>
  );
}

/** Vocab panel for the student lesson page. */
export function VocabCard({ lessonId }: { lessonId: string }) {
  if (!VOCAB[lessonId]) return null;
  return (
    <section className="card" aria-labelledby="vocab-h">
      <div className="card__head">
        <h2 id="vocab-h">Vocab</h2>
      </div>
      <div className="card__body">
        <Terms lessonId={lessonId} />
      </div>
    </section>
  );
}
