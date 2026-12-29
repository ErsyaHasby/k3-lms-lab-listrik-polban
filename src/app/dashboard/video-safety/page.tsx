import { redirect } from "next/navigation";
import { Clock, PlayCircle } from "lucide-react";
import { getSession } from "@/lib/auth";
import { getSafetyVideos } from "@/lib/public-data";
import { LmsShell } from "@/components/LmsShell";

export const dynamic = "force-dynamic";

export default async function DashboardVideoSafetyPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const videos = await getSafetyVideos();

  return (
    <LmsShell
      user={session}
      title="Video Safety Induction"
      subtitle="Tonton video pengarahan keselamatan kerja listrik sebelum praktikum"
    >
      <div className="grid gap-5 md:grid-cols-2">
        {videos.length > 0 ? (
          videos.map((video) => (
            <article
              key={video.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="aspect-video w-full bg-slate-900">
                <iframe
                  src={video.videoUrl}
                  title={video.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">
                    {video.category}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5" />
                    {video.durationLabel}
                  </span>
                </div>
                <h2 className="mt-3 font-heading text-base font-bold text-slate-900">
                  {video.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {video.description}
                </p>
              </div>
            </article>
          ))
        ) : (
          <div className="col-span-2 rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <PlayCircle className="mx-auto h-10 w-10 text-red-600" />
            <p className="mt-3 text-sm font-medium text-slate-700">
              Belum ada video safety yang tersedia.
            </p>
          </div>
        )}
      </div>
    </LmsShell>
  );
}
