import { LeaderShell } from "@/components/dash/LeaderShell";
import { DISTRICT } from "@/lib/dash/leaders";

export default function DistrictLayout({ children }: LayoutProps<"/dashboard/district">) {
  return (
    <LeaderShell role="district" initials={DISTRICT.initials} name={DISTRICT.lead}>
      {children}
    </LeaderShell>
  );
}
