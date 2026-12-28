import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { LmsShell } from "@/components/LmsShell";
import { StudentDashboardClient } from "@/components/StudentDashboardClient";
import { LecturerDashboardClient } from "@/components/LecturerDashboardClient";

export const dynamic = "force-dynamic";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const sp = await searchParams;
  if (sp.code) {
    const matched = await prisma.practicum.findUnique({
      where: { code: sp.code },
      select: { id: true },
    });
    if (matched) {
      redirect(`/praktikum/${matched.id}`);
    }
  }

  if (session.role === "LECTURER" || session.role === "ADMIN") {
    const students = await prisma.user.findMany({
      where: { role: "STUDENT" },
      orderBy: { name: "asc" },
    });

    const practicums = await prisma.practicum.findMany({
      where: { isActive: true },
      orderBy: { title: "asc" },
    });

    const attempts = await prisma.pretestAttempt.findMany({
      orderBy: { score: "desc" },
    });

    const permits = await prisma.workPermit.findMany();
    const logbooks = await prisma.logbook.findMany();

    const rows = students.flatMap((stu) =>
      practicums.map((prac) => {
        const stuAttempts = attempts.filter(
          (a) => a.userId === stu.id && a.practicumId === prac.id
        );
        const bestScore =
          stuAttempts.length > 0
            ? Math.max(...stuAttempts.map((a) => a.score))
            : null;
        const hasAccessCard = stuAttempts.some((a) => a.passed);
        const hasWorkPermit = permits.some(
          (p) => p.userId === stu.id && p.practicumId === prac.id
        );
        const lb = logbooks.find(
          (l) => l.userId === stu.id && l.practicumId === prac.id
        );

        return {
          studentId: stu.id,
          studentName: stu.name,
          nimNip: stu.nimNip,
          kelas: stu.kelas || "-",
          practicumId: prac.id,
          practicumTitle: prac.title,
          bestPretestScore: bestScore,
          hasAccessCard,
          hasWorkPermit,
          logbookId: lb?.id ?? null,
          logbookStatus: lb?.status ?? null,
          logbookScore: lb?.score ?? null,
          lecturerNotes: lb?.lecturerNotes ?? null,
          logbookSummary: lb?.summary ?? null,
          logbookObservations: lb?.observations ?? null,
        };
      })
    );

    return (
      <LmsShell
        user={session}
        title="Gradebook & Monitoring K3"
        subtitle="Pantau kelulusan Pre-Test, Access Card, dan nilai Logbook mahasiswa"
      >
        <LecturerDashboardClient rows={rows} totalStudents={students.length} />
      </LmsShell>
    );
  }

  // Student Dashboard
  const today = new Date();
  const todayStr = today.toISOString().split("T")[0];

  const schedules = await prisma.practicumSchedule.findMany({
    where: { isActive: true },
    include: {
      lab: { select: { name: true } },
    },
    orderBy: { scheduleDate: "asc" },
  });

  const mappedSchedules = schedules.map((s) => {
    const dateStr = s.scheduleDate.toISOString().split("T")[0];
    return {
      id: s.id,
      title: s.title,
      practicumId: s.practicumId,
      labName: s.lab.name,
      scheduleDate: s.scheduleDate.toISOString(),
      startTime: s.startTime,
      endTime: s.endTime,
      kelas: s.kelas,
      isToday: dateStr === todayStr,
    };
  });

  const practicums = await prisma.practicum.findMany({
    where: { isActive: true },
    include: {
      course: {
        include: {
          lab: { select: { name: true } },
        },
      },
      pretestAttempts: {
        where: { userId: session.userId },
        orderBy: { score: "desc" },
      },
      workPermits: {
        where: { userId: session.userId },
        take: 1,
      },
      logbooks: {
        where: { userId: session.userId },
        take: 1,
      },
    },
    orderBy: { title: "asc" },
  });

  const practicumCards = practicums.map((p) => {
    const bestAttempt = p.pretestAttempts[0] ?? null;
    const lb = p.logbooks[0] ?? null;
    return {
      id: p.id,
      code: p.code,
      title: p.title,
      courseTitle: p.course.title,
      labName: p.course.lab.name,
      passedPretest: p.pretestAttempts.some((a) => a.passed),
      bestScore: bestAttempt?.score ?? null,
      hasPermit: p.workPermits.length > 0,
      logbookStatus: lb?.status ?? null,
      logbookScore: lb?.score ?? null,
      lastAttemptAt: bestAttempt?.createdAt.toISOString() ?? null,
    };
  });

  return (
    <LmsShell
      user={session}
      title="Beranda LMS Mahasiswa"
      subtitle="Pantau jadwal hari ini, progres K3, Access Card, dan Logbook praktikum"
    >
      <StudentDashboardClient
        studentName={session.name}
        nimNip={session.nimNip}
        kelas={session.kelas ?? null}
        todaySchedules={mappedSchedules.filter((s) => s.isToday)}
        upcomingSchedules={mappedSchedules.slice(0, 5)}
        practicums={practicumCards}
      />
    </LmsShell>
  );
}
