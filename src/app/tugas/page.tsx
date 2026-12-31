import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, CheckCircle2, Circle, ClipboardList } from "lucide-react";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { LmsShell } from "@/components/LmsShell";

export const dynamic = "force-dynamic";

export default async function TugasPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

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

  return (
    <LmsShell
      user={session}
      title="Tugas & Kewajiban K3"
      subtitle="Daftar tugas wajib tiap modul praktikum: Pre-Test K3 (> 90), Work Permit, dan Pengumpulan Logbook"
    >
      <div className="space-y-4">
        {practicums.map((prac) => {
          const passedPretest = prac.pretestAttempts.some((a) => a.passed);
          const bestScore = prac.pretestAttempts[0]?.score ?? null;
          const hasPermit = prac.workPermits.length > 0;
          const logbook = prac.logbooks[0] ?? null;
          const submittedLogbook =
            logbook?.status === "SUBMITTED" || logbook?.status === "GRADED";

          const doneCount =
            (passedPretest ? 1 : 0) +
            (hasPermit ? 1 : 0) +
            (submittedLogbook ? 1 : 0);

          return (
            <div
              key={prac.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-red-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-red-700">
                      {prac.code}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {prac.course.lab.name}
                    </span>
                  </div>
                  <h2 className="mt-2 font-heading text-base font-bold text-slate-900">
                    {prac.title}
                  </h2>
                </div>

                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-700">
                    {doneCount}/3 Selesai
                  </span>
                  <Link
                    href={`/praktikum/${prac.id}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-red-600 px-4 text-xs font-semibold text-white hover:bg-red-700"
                  >
                    <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
                    Kerjakan
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-3">
                <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3 py-2.5">
                  {passedPretest ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-green-600" />
                  ) : (
                    <Circle className="h-4 w-4 shrink-0 text-slate-400" />
                  )}
                  <div className="text-xs">
                    <p className="font-semibold text-slate-800">Pre-Test K3</p>
                    <p className="text-slate-500">
                      {passedPretest
                        ? `Lulus (Skor ${bestScore ?? 100})`
                        : bestScore !== null
                          ? `Skor terbaik: ${bestScore} (Perlu > 90)`
                          : "Belum dikerjakan"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3 py-2.5">
                  {hasPermit ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-green-600" />
                  ) : (
                    <Circle className="h-4 w-4 shrink-0 text-slate-400" />
                  )}
                  <div className="text-xs">
                    <p className="font-semibold text-slate-800">Work Permit</p>
                    <p className="text-slate-500">
                      {hasPermit ? "Izin kerja terbit" : "Menunggu ceklis APD"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3 py-2.5">
                  {submittedLogbook ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-green-600" />
                  ) : (
                    <Circle className="h-4 w-4 shrink-0 text-slate-400" />
                  )}
                  <div className="text-xs">
                    <p className="font-semibold text-slate-800">Logbook</p>
                    <p className="text-slate-500">
                      {logbook?.status === "GRADED"
                        ? `Dinilai (${logbook.score ?? "-"})`
                        : logbook?.status === "SUBMITTED"
                          ? "Sudah dikumpulkan"
                          : logbook?.status === "DRAFT"
                            ? "Draft tersimpan"
                            : "Belum dikumpulkan"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </LmsShell>
  );
}
