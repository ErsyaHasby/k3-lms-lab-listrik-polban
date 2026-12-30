import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { LmsShell } from "@/components/LmsShell";
import { KalenderPraktikumClient } from "@/components/KalenderPraktikumClient";

export const dynamic = "force-dynamic";

export default async function KalenderPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const [schedules, practicums] = await Promise.all([
    prisma.practicumSchedule.findMany({
      where: { isActive: true },
      include: {
        lab: { select: { name: true, location: true } },
        practicum: { select: { id: true, code: true, title: true } },
      },
      orderBy: { scheduleDate: "asc" },
    }),
    prisma.practicum.findMany({
      where: { isActive: true },
      include: {
        course: { select: { title: true } },
      },
    }),
  ]);

  return (
    <LmsShell
      user={session}
      title="Kalender Praktikum"
      subtitle="Jadwal praktikum 16 pertemuan per semester dan status kesiapan K3"
    >
      <KalenderPraktikumClient
        userName={session.name}
        dbSchedules={schedules.map((s) => ({
          id: s.id,
          title: s.title,
          scheduleDate: s.scheduleDate.toISOString(),
          startTime: s.startTime,
          endTime: s.endTime,
          kelas: s.kelas,
          labName: s.lab.name,
          practicumId: s.practicum.id,
          practicumCode: s.practicum.code,
          practicumTitle: s.practicum.title,
        }))}
        practicums={practicums.map((p) => ({
          id: p.id,
          code: p.code,
          title: p.title,
          courseTitle: p.course.title,
        }))}
      />
    </LmsShell>
  );
}
