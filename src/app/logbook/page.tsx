import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock, FileSpreadsheet } from "lucide-react";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { LmsShell } from "@/components/LmsShell";

export const dynamic = "force-dynamic";

const STATUS_BADGE: Record<string, { label: string; className: string }> = {
  GRADED: {
    label: "Dinilai",
    className: "bg-green-50 text-green-700",
  },
  SUBMITTED: {
    label: "Terkumpul",
    className: "bg-blue-50 text-blue-700",
  },
  DRAFT: {
    label: "Draft",
    className: "bg-amber-50 text-amber-800",
  },
};

export default async function LogbookPage() {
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
      title="Logbook Praktikum"
      subtitle="Pantau status pengisian draft, pengumpulan, dan penilaian logbook tiap modul praktikum"
    >
      <div className="grid gap-4 md:grid-cols-2">
        {practicums.map((prac) => {
          const lb = prac.logbooks[0] ?? null;
          const badge = lb ? STATUS_BADGE[lb.status] : null;

          return (
            <div
              key={prac.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-red-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-red-700">
                    {prac.code}
                  </span>
                  {badge ? (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badge.className}`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {badge.label}
                      {lb?.score !== null && lb?.score !== undefined
                        ? ` · ${lb.score}`
                        : ""}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      Belum Diisi
                    </span>
                  )}
                </div>

                <h2 className="mt-3 font-heading text-base font-bold text-slate-900">
                  {prac.title}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {prac.course.title} · {prac.course.lab.name}
                </p>

                {lb?.summary && (
                  <p className="mt-3 line-clamp-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
                    {lb.summary}
                  </p>
                )}
              </div>

              <div className="mt-4 border-t border-slate-100 pt-3">
                <Link
                  href={`/praktikum/${prac.id}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-red-600 px-4 text-xs font-semibold text-white hover:bg-red-700"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
                  {lb ? "Lihat / Edit Logbook" : "Isi Logbook"}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </LmsShell>
  );
}
