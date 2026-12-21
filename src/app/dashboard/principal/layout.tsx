import { LeaderShell } from "@/components/dash/LeaderShell";
import { PRINCIPAL } from "@/lib/dash/leaders";

export default function PrincipalLayout({ children }: LayoutProps<"/dashboard/principal">) {
  return (
    <LeaderShell role="principal" initials={PRINCIPAL.initials} name={PRINCIPAL.name}>
      {children}
    </LeaderShell>
  );
}
