import { notFound, redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PracticumWorkspaceClient } from "@/components/PracticumWorkspaceClient";

export const dynamic = "force-dynamic";

export default async function PracticumDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const { id } = await params;

  const practicum = await prisma.practicum.findUnique({
    where: { id },
    include: {
      course: { include: { lab: true } },
      pretestQuestions: { orderBy: { createdAt: "asc" } },
      pretestAttempts: {
        where: { userId: session.userId },
        orderBy: { score: "desc" },
        take: 1,
      },
      workPermits: {
        where: { userId: session.userId },
        orderBy: { createdAt: "desc" },
        take: 1,
      },
      logbooks: {
        where: { userId: session.userId },
        take: 1,
      },
    },
  });

  if (!practicum) {
    notFound();
  }

  const bestAttempt = practicum.pretestAttempts[0] ?? null;
  const latestPermit = practicum.workPermits[0] ?? null;
  const logbook = practicum.logbooks[0] ?? null;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <PracticumWorkspaceClient
        studentName={session.name}
        nimNip={session.nimNip}
        kelas={session.kelas ?? null}
        practicum={{
          id: practicum.id,
          code: practicum.code,
          title: practicum.title,
          description: practicum.description,
          sopSummary: practicum.sopSummary,
          hazards: Array.isArray(practicum.hazards)
            ? (practicum.hazards as { hazard: string; risk: string; control: string }[])
            : [],
          components: Array.isArray(practicum.components)
            ? (practicum.components as string[])
            : [],
          instructions: Array.isArray(practicum.instructions)
            ? (practicum.instructions as string[])
            : [],
        }}
        questions={practicum.pretestQuestions.map((q) => ({
          id: q.id,
          question: q.question,
          optionA: q.optionA,
          optionB: q.optionB,
          optionC: q.optionC,
          optionD: q.optionD,
        }))}
        bestAttempt={
          bestAttempt
            ? {
                score: bestAttempt.score,
                passed: bestAttempt.passed,
                createdAt: bestAttempt.createdAt.toISOString(),
              }
            : null
        }
        latestPermit={
          latestPermit
            ? {
                permitNumber: latestPermit.permitNumber,
                apdChecked: Array.isArray(latestPermit.apdChecked)
                  ? (latestPermit.apdChecked as string[])
                  : [],
                toolsChecked: Array.isArray(latestPermit.toolsChecked)
                  ? (latestPermit.toolsChecked as string[])
                  : [],
                createdAt: latestPermit.createdAt.toISOString(),
              }
            : null
        }
          logbook={
          logbook
            ? {
                status: logbook.status,
                summary: logbook.summary,
                observations: logbook.observations,
                conclusion: logbook.conclusion || "",
                score: logbook.score,
                lecturerNotes: logbook.lecturerNotes,
              }
            : null
        }
      />
    </div>
  );
}
