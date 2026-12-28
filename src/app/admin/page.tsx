import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { LmsShell } from "@/components/LmsShell";
import { AdminPanelClient } from "@/components/AdminPanelClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }
  if (session.role !== "ADMIN") {
    redirect("/dashboard");
  }

  const [schedules, labs, practicums, users] = await Promise.all([
    prisma.practicumSchedule.findMany({
      include: {
        lab: { select: { name: true } },
        practicum: { select: { title: true } },
      },
      orderBy: { scheduleDate: "asc" },
    }),
    prisma.lab.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } }),
    prisma.practicum.findMany({ select: { id: true, title: true }, orderBy: { title: "asc" } }),
    prisma.user.findMany({
      select: { id: true, name: true, email: true, nimNip: true, role: true, kelas: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <LmsShell
      user={session}
      title="Panel Admin K3 LMS"
      subtitle="Kelola jadwal kalender praktikum, laboratorium, dan data pengguna"
    >
      <AdminPanelClient
        schedules={schedules.map((s) => ({
          id: s.id,
          title: s.title,
          labName: s.lab.name,
          practicumTitle: s.practicum.title,
          scheduleDate: s.scheduleDate.toISOString(),
          startTime: s.startTime,
          endTime: s.endTime,
          kelas: s.kelas,
        }))}
        labs={labs}
        practicums={practicums}
        users={users}
      />
    </LmsShell>
  );
}
