import Link from "next/link";
import Logo from "./Logo";

export default function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-line bg-paper-2/60">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-muted">
            Paid internships for 11th and 12th graders in San Francisco and Oakland, with the money skills to make the most of every paycheck.
          </p>
        </div>
        <FooterCol title="Students" links={[["How it works", "/students"], ["Browse internships", "/internships"], ["Work-Ready Stack", "/ready"], ["Paycheck calculator", "/paycheck"]]} />
        <FooterCol title="Partners" links={[["Host interns", "/employers"], ["Employer dashboard", "/employer"], ["Schools & districts", "/schools"], ["Teacher dashboard", "/teacher"]]} />
        <FooterCol title="Program" links={[["2027 program", "/program"], ["Verify a credential", "/verify"], ["District view", "/district"], ["Demo tour", "/demo"]]} />
      </div>
      <p className="mx-auto max-w-6xl px-4 pb-8 text-xs text-muted">
        Demo build. Employers, roles, pay, dates and people shown here are illustrative. Progress is saved only in this browser.
      </p>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="mb-2 font-bold">{title}</p>
      <ul className="space-y-1.5">
        {links.map(([label, href]) => (
          <li key={href}>
            <Link href={href} className="text-ink-2 hover:text-ink hover:underline">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
