import Link from "next/link";
import { redirect } from "next/navigation";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDateId } from "@/lib/utils";
import { LmsShell } from "@/components/LmsShell";

export const dynamic = "force-dynamic";

export default async function KalenderPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const schedules = await prisma.practicumSchedule.findMany({
    where: { isActive: true },
    include: {
      lab: { select: { name: true, location: true } },
      practicum: { select: { id: true, code: true, title: true } },
    },
    orderBy: { scheduleDate: "asc" },
  });

  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <LmsShell
      user={session}
      title="Kalender Praktikum"
      subtitle="Jadwal praktikum laboratorium listrik dan status kesiapan K3"
    >
      <div className="space-y-4">
        {schedules.map((sch) => {
          const isToday = sch.scheduleDate.toISOString().split("T")[0] === todayStr;
          return (
            <div
              key={sch.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-red-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-red-700">
                    {sch.practicum.code}
                  </span>
                  {isToday && (
                    <span className="rounded-full bg-red-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                      HARI INI
                    </span>
                  )}
                  {sch.kelas && (
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                      Kelas {sch.kelas}
                    </span>
                  )}
                </div>

                <h2 className="mt-2 font-heading text-base font-bold text-slate-900">
                  {sch.title}
                </h2>

                <div className="mt-2 flex flex-wrap gap-4 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-red-600" />
                    {formatDateId(sch.scheduleDate)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <Clock className="h-3.5 w-3.5 text-red-600" />
                    {sch.startTime} - {sch.endTime}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-red-600" />
                    {sch.lab.name}
                  </span>
                </div>

                {sch.notes && (
                  <p className="mt-2 text-xs text-slate-500">{sch.notes}</p>
                )}
              </div>

              <Link
                href={`/praktikum/${sch.practicum.id}`}
                className="inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-xl bg-red-600 px-4 text-xs font-semibold text-white hover:bg-red-700"
              >
                Buka Modul K3
              </Link>
            </div>
          );
        })}

        {schedules.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Belum ada jadwal praktikum aktif di kalender.
          </div>
        )}
      </div>
    </LmsShell>
  );
}
