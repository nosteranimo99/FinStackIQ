import { LeaderShell } from "@/components/dash/LeaderShell";

export default function FamilyLayout({ children }: LayoutProps<"/dashboard/family">) {
  return (
    <LeaderShell role="family" initials="CF" name="the Carter family">
      {children}
    </LeaderShell>
  );
}
