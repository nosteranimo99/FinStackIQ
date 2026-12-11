import { VOCAB } from "@/lib/dash/vocab";

/** Collapsible vocab list for one lesson. */
export function Vocab({ lessonId }: { lessonId: string }) {
  const terms = VOCAB[lessonId];
  if (!terms) return null;
  return (
    <details className="vocab">
      <summary>Vocab · {terms.length} terms</summary>
      <dl className="vocab__list">
        {terms.map(([t, d]) => (
          <div key={t}>
            <dt>{t}</dt>
            <dd>{d}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
