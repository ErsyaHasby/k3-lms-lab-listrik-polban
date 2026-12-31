import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { LmsShell } from "@/components/LmsShell";
import { LabPracticumClient } from "@/components/LabPracticumClient";

export const dynamic = "force-dynamic";

export default async function LabPraktikumPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const labs = await prisma.lab.findMany({
    where: { isActive: true },
    include: {
      courses: {
        include: {
          practicums: {
            where: { isActive: true },
            include: {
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
          },
        },
      },
    },
    orderBy: { name: "asc" },
  });

  const mappedLabs = labs.map((lab) => ({
    id: lab.id,
    code: lab.code,
    name: lab.name,
    location: lab.location,
    description: lab.description,
    capacity: lab.capacity,
    imageUrl: lab.imageUrl,
    practicums: lab.courses.flatMap((course) =>
      course.practicums.map((p) => {
        const bestAttempt = p.pretestAttempts[0] ?? null;
        const lb = p.logbooks[0] ?? null;
        return {
          id: p.id,
          code: p.code,
          title: p.title,
          description: p.description,
          courseTitle: course.title,
          passedPretest: p.pretestAttempts.some((a) => a.passed),
          bestScore: bestAttempt?.score ?? null,
          hasPermit: p.workPermits.length > 0,
          logbookStatus: lb?.status ?? null,
          lastAttemptAt: bestAttempt?.createdAt.toISOString() ?? null,
        };
      })
    ),
  }));

  return (
    <LmsShell
      user={session}
      title="Lab Praktikum"
      subtitle="Pilih laboratorium dan modul praktikum untuk memulai Pre-Test K3, Work Permit, dan Logbook"
    >
      <LabPracticumClient
        studentName={session.name}
        nimNip={session.nimNip}
        kelas={session.kelas ?? null}
        labs={mappedLabs}
      />
    </LmsShell>
  );
}
