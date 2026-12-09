import { Navbar } from "@/Components/Navbar";
import K3MobileBottomNav from "@/Components/K3MobileBottomNav";
import { useQuery } from "@tanstack/react-query";
import { contentApi, authApi } from "@spa/lib/api";
import { Loader2, Video, ShieldCheck, AlertTriangle } from "lucide-react";

const fallbackVideos = [
  {
    id: 1,
    title: "Panduan Keselamatan Umum Lab",
    description: "Prosedur dasar keselamatan kerja sebelum memasuki laboratorium listrik.",
    url: "https://www.youtube.com/embed/ccSNDVam8YU",
  },
  {
    id: 2,
    title: "Safety Induction Laboratorium",
    description: "Pengenalan prosedur keselamatan di laboratorium mesin dan instalasi listrik.",
    url: "https://www.youtube.com/embed/K7SSCLHwiqQ",
  },
  {
    id: 3,
    title: "Penggunaan APD (Alat Pelindung Diri)",
    description: "Cara menggunakan alat pelindung diri sesuai standar K3 kelistrikan.",
    url: "https://www.youtube.com/embed/18-Ykh-Z6Zk",
  },
  {
    id: 4,
    title: "Tanggap Darurat Gempa Bumi",
    description: "Prosedur evakuasi dan titik kumpul keselamatan saat terjadi gempa bumi.",
    url: "https://www.youtube.com/embed/HbjvYaLVQgw",
  },
  {
    id: 5,
    title: "Pencegahan Kecelakaan Kerja",
    description: "Langkah antisipasi bahaya listrik dan mekanik di area kerja.",
    url: "https://www.youtube.com/embed/GFkkfO1Xi7s",
  },
];

export default function VideoSafety() {
  const { data: user } = useQuery({
    queryKey: ["user"],
    queryFn: authApi.getUser,
    retry: false,
  });

  const { data: landingContent, isLoading, error } = useQuery({
    queryKey: ["landing-content"],
    queryFn: contentApi.getLandingContent,
    retry: false,
  });

  const videos =
    landingContent?.videos?.length > 0 ? landingContent.videos : fallbackVideos;

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-zinc-900">
      <Navbar isSPA user={user} />

      <main className="mx-auto max-w-[1280px] px-4 sm:px-6 pt-28 pb-24 lg:pb-16">
        <header className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold text-red-700 mb-2">
            Safety Induction
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight">
            Video Keselamatan Kerja
          </h1>
          <p className="mt-3 text-base text-zinc-600 leading-relaxed">
            Tonton panduan visual keselamatan kerja dan prosedur tanggap darurat sebelum melaksanakan praktikum di laboratorium teknik listrik.
          </p>
        </header>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-red-600 mb-3" aria-hidden="true" />
            <p className="text-sm text-zinc-600">Memuat daftar video keselamatan...</p>
          </div>
        ) : error && videos.length === 0 ? (
          <div className="mx-auto max-w-md rounded-xl border border-red-200 bg-red-50 p-6 text-center">
            <AlertTriangle className="mx-auto h-7 w-7 text-red-700 mb-2" aria-hidden="true" />
            <p className="font-heading text-sm font-semibold text-red-900">Gagal memuat video</p>
            <p className="mt-1 text-xs text-red-800">Silakan muat ulang halaman beberapa saat lagi.</p>
          </div>
        ) : videos.length === 0 ? (
          <div className="mx-auto max-w-md rounded-xl border border-zinc-200 bg-white p-6 text-center">
            <Video className="mx-auto h-7 w-7 text-zinc-400 mb-2" aria-hidden="true" />
            <p className="font-heading text-sm font-semibold text-zinc-800">Belum ada video keselamatan</p>
            <p className="mt-1 text-xs text-zinc-600">Admin dapat mengunggah video melalui panel admin.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video: any, idx: number) => (
              <article
                key={video.id || idx}
                className="rounded-xl overflow-hidden bg-white border border-zinc-200 hover:border-red-300 transition-colors flex flex-col"
              >
                <div className="aspect-video w-full bg-zinc-900">
                  <iframe
                    src={video.url || video.video_url}
                    title={video.title}
                    className="w-full h-full"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="inline-flex items-center gap-1 rounded-md bg-red-50 border border-red-200/70 px-2 py-0.5 text-[11px] font-semibold text-red-700">
                        <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                        Video K3
                      </span>
                    </div>
                    <h2 className="font-heading text-base font-bold text-zinc-900 leading-snug">
                      {video.title}
                    </h2>
                    {video.description && (
                      <p className="mt-1.5 text-sm text-zinc-600 leading-relaxed">
                        {video.description}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <K3MobileBottomNav user={user} />
    </div>
  );
}
