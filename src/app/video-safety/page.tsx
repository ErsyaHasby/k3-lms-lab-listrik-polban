import { PlayCircle, Clock } from "lucide-react";
import { getSession } from "@/lib/auth";
import { getSafetyVideos } from "@/lib/public-data";
import { PublicNavbar } from "@/components/PublicNavbar";
import { PublicFooter } from "@/components/PublicFooter";

export const dynamic = "force-dynamic";

export default async function VideoSafetyPage() {
  const session = await getSession();
  const videos = await getSafetyVideos();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <PublicNavbar
        isAuthenticated={Boolean(session)}
        userName={session?.name ?? null}
        userEmail={session?.email ?? null}
        userRole={session?.role ?? null}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="border-b border-slate-200 pb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-red-600">
            Modul Video K3
          </p>
          <h1 className="mt-1 font-heading text-2xl font-bold text-slate-900 sm:text-3xl">
            Video Safety Induction Laboratorium Listrik
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Tonton video pengarahan keselamatan kerja listrik, penggunaan APD,
            dan prosedur Lockout/Tagout (LOTO) sebelum mengerjakan Pre-Test K3.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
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
                  <h2 className="mt-3 font-heading text-lg font-bold text-slate-900">
                    {video.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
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
      </main>

      <PublicFooter />
    </div>
  );
}
