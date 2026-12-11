import { StudentShell } from "@/components/dash/StudentShell";

export default function StudentLayout({ children }: LayoutProps<"/dashboard/student">) {
  return <StudentShell>{children}</StudentShell>;
}
