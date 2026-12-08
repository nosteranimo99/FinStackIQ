/** FinStack IQ mark: three stacked bars climbing, like a stack of bills or a bar chart. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        <rect x="2" y="17" width="24" height="7" rx="2" fill="#0e1b2b" />
        <rect x="5" y="9.5" width="19" height="6" rx="2" fill="#0d7a4e" />
        <rect x="8" y="3" width="14" height="5" rx="2" fill="#c8f03c" stroke="#0e1b2b" strokeWidth="1.2" />
      </svg>
      <span className="font-display text-lg font-extrabold tracking-tight">
        FinStack <span className="text-green">IQ</span>
      </span>
    </span>
  );
}
