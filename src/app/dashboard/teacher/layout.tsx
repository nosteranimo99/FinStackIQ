import { TeacherShell } from "@/components/dash/TeacherShell";

export default function TeacherLayout({ children }: LayoutProps<"/dashboard/teacher">) {
  return <TeacherShell>{children}</TeacherShell>;
}
