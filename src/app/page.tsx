import { getSession } from "@/lib/auth";
import { getFaqs, getPublicHomeData, getSafetyVideos } from "@/lib/public-data";
import { PublicNavbar } from "@/components/PublicNavbar";
import { PublicFooter } from "@/components/PublicFooter";
import { LandingHomeClient } from "@/components/LandingHomeClient";

export const dynamic = "force-dynamic";

const FALLBACK_FAQS = [
  {
    id: "fallback-1",
    question: "Bagaimana jika nilai pre-test di bawah 90?",
    answer:
      "Kamu boleh mengulang pre-test sampai mendapatkan nilai di atas 90 (> 90). Sebaiknya tinjau kembali video Safety Induction sebelum mencoba lagi agar lebih memahami prosedur keselamatannya.",
  },
  {
    id: "fallback-2",
    question: "Apakah access card harus ditunjukkan ke dosen?",
    answer:
      "Status kelulusan dan access card kamu sudah terlihat otomatis oleh dosen pengampu di sistem. Namun, kamu tetap bisa mengunduhnya dalam format PDF sebagai arsip pribadi atau cadangan saat diminta di lab.",
  },
  {
    id: "fallback-3",
    question: "Kapan logbook diisi?",
    answer:
      "Logbook diisi setelah sesi praktikum selesai. Kamu dapat menyimpannya terlebih dahulu sebagai draf dan melanjutkannya kapan saja sesuai tenggat dari dosen.",
  },
  {
    id: "fallback-4",
    question: "Apakah dokumen bisa diunduh?",
    answer:
      "Ya. Access card dapat diunduh sebagai PDF, sedangkan work permit dan ceklis peralatan dapat diunduh lalu dicetak untuk keperluan peminjaman alat di laboratorium.",
  },
];

export default async function HomePage() {
  const [session, homeData, videos, dbFaqs] = await Promise.all([
    getSession(),
    getPublicHomeData(),
    getSafetyVideos(),
    getFaqs(),
  ]);

  const introVideo = videos[0];
  const faqs =
    dbFaqs.length > 0
      ? dbFaqs.map((f) => ({
          id: f.id,
          question: f.question,
          answer: f.answer,
        }))
      : FALLBACK_FAQS;

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <PublicNavbar
        isAuthenticated={Boolean(session)}
        userName={session?.name ?? null}
        userEmail={session?.email ?? null}
        userRole={session?.role ?? null}
      />

      <LandingHomeClient
        isAuthenticated={Boolean(session)}
        labs={homeData.labs.map((l) => ({
          id: l.id,
          code: l.code,
          name: l.name,
          description: l.description,
          imageUrl: l.imageUrl,
        }))}
        introVideoUrl={
          introVideo?.videoUrl ?? "https://www.youtube.com/embed/ccSNDVam8YU"
        }
        introVideoTitle={
          introVideo?.title ?? "Safety Induction Laboratorium Listrik POLBAN"
        }
        faqs={faqs}
      />

      <PublicFooter />
    </div>
  );
}
