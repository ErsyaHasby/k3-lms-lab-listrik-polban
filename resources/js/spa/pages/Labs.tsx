import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Navbar } from "@/Components/Navbar";
import K3MobileBottomNav from "@/Components/K3MobileBottomNav";
import QRScannerModal from "@/Components/QRScannerModal";
import { Beaker, FlaskConical, Microscope, Shield, BookOpen, CheckCircle2, FileText, Download, Users, ChevronRight, Zap, Lock, QrCode, AlertTriangle, Loader2, ExternalLink } from "lucide-react";
import { Badge } from "@spa/components/ui/badge";
import { Button } from "@spa/components/ui/button";
import ExportLogbookModal from "@spa/components/ExportLogbookModal";
import { authApi, labsApi, practicumsApi, contentApi } from "@spa/lib/api";
import { useQuery } from "@tanstack/react-query";

const iconMap: Record<string, any> = {
  Beaker,
  FlaskConical,
  Microscope,
  Shield,
  BookOpen,
  CheckCircle2,
  FileText,
  Download,
  Users,
  Zap,
  Lock,
};

const features = [
  {
    icon: Shield,
    title: "Keselamatan Terjamin",
    description: "Fitur untuk panduan Keselamatan dan Kesehatan Kerja (K3) yang terintegrasi dalam setiap kegiatan praktikum. Pengguna akan mendapatkan informasi mengenai potensi bahaya, pengendalian risiko serta edukasi K3 interaktif",

  },
  {
    icon: BookOpen,
    title: "Log Book",
    description: "Fitur ini berfungsi sebagai media pencatatan seluruh aktivitas praktikum yang dilakukan oleh pengguna. Setiap kegiatan, hasil pengamatan, serta kendala yang terjadi dapat didokumentasikan secara sistematis",
  },
  {
    icon: CheckCircle2,
    title: "Checklist Lengkap",
    description: "Fitur untuk memastikan bahwa seluruh kebutuhan praktikum telah siap sebelum kegiatan dimulai. Checklist mencakup peralatan, bahan, serta prosedur yang harus dipenuhi.",
  },
];

const safetyVideos = [
  {
    id: 1,
    title: "Safety Induction Umum Laboratorium",
    description: "Pengenalan aturan dasar keselamatan sebelum memasuki laboratorium.",
    url: "https://www.youtube.com/embed/nroMrnEDtnc?si=MDtoautudyh28uJw",
  },
  {
    id: 2,
    title: "Penggunaan APD dan Peralatan Darurat",
    description: "Cara menggunakan alat pelindung diri dan peralatan darurat dengan benar.",
    url: "https://www.youtube.com/embed/VIDEO_ID_2",
  },
  {
    id: 3,
    title: "Prosedur Tanggap Darurat di Lab",
    description: "Langkah-langkah yang harus dilakukan saat terjadi insiden di laboratorium.",
    url: "https://www.youtube.com/embed/VIDEO_ID_3",
  },
];

const howItWorksSteps = [
  {
    step: "01",
    title: "Pilih laboratorium",
    description: "Pilih laboratorium tujuan Anda dari daftar yang tersedia di sistem.",
  },
  {
    step: "02",
    title: "Ikuti instruksi K3 interaktif",
    description: "Baca instruksi keselamatan, cek peralatan, dan pahami alur praktikum sebelum mulai.",
  },
  {
    step: "03",
    title: "Catat progres di logbook digital",
    description: "Isi logbook secara digital sebagai bukti kehadiran dan progres praktikum Anda.",
  },
];



const Labs = () => {
  const [showExportModal, setShowExportModal] = useState(false);
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Fetch current user
  const { data: userData } = useQuery({
    queryKey: ['user'],
    queryFn: authApi.getUser,
    retry: false,
  });

  const user = userData;

  // Handle post-login export redirect
  useEffect(() => {
    if (searchParams.get('export') === '1' && user) {
      setShowExportModal(true);
      // Clean up URL parameter
      const newParams = new URLSearchParams(searchParams);
      newParams.delete('export');
      setSearchParams(newParams, { replace: true });
    }
  }, [searchParams, !!user, setSearchParams]);
  // Inject user to window for the shared Navbar component fallback
  useEffect(() => {
    if (user) window.auth = { user };
  }, [user]);

  const handleLogout = () => {
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = '/logout';

    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
    if (csrfToken) {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = '_token';
      input.value = csrfToken;
      form.appendChild(input);
    }

    document.body.appendChild(form);
    form.submit();
  };

  // Fetch labs from API
  const { data: labsData, isLoading, error } = useQuery({
    queryKey: ['labs'],
    queryFn: labsApi.getAll,
  });

  // Fetch random 3 practicums
  const { data: randomPracticumsData } = useQuery({
    queryKey: ['practicums', 'random'],
    queryFn: practicumsApi.getRandom,
  });

  const labs = labsData?.data || [];
  const randomPracticums = randomPracticumsData?.data || [];

  // Fetch landing content
  const { data: landingContent } = useQuery({
    queryKey: ['landing-content'],
    queryFn: contentApi.getLandingContent,
    retry: false,
  });

  const dynamicFeatures = landingContent?.features?.length > 0
    ? landingContent.features.map((f: any) => ({ ...f, icon: iconMap[f.icon] || Shield }))
    : features;

  const dynamicVideos = landingContent?.videos?.length > 0 ? landingContent.videos : safetyVideos;
  const dynamicSteps = landingContent?.steps?.length > 0 ? landingContent.steps : howItWorksSteps;
  const dynamicFiles = landingContent?.files || [];
  const dynamicSettings = landingContent?.settings || {};

  const totalLabs = labs.length;
  const totalPracticumsPreview = randomPracticums.length;

  // Show only first 6 items
  const displayedLabs = labs.slice(0, 6);
  const displayedPracticums = randomPracticums.slice(0, 6);
  const nextPracticum = displayedPracticums[0];
  const [featuredVideo, ...otherVideos] = dynamicVideos;

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-white scroll-smooth font-sans text-zinc-900">
      <Navbar isSPA onScrollToId={scrollToId} />

      {/* Hero Section: Clean white canvas with subtle Safety Red radial glow */}
      <header
        id="hero"
        className="relative overflow-hidden bg-white pt-28 pb-16 md:pt-32 md:pb-24 border-b border-zinc-200/80"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 75% 40%, rgba(220, 38, 38, 0.06) 0%, rgba(255, 255, 255, 0) 60%)",
          }}
        />

        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
            <div className="space-y-6 text-center md:text-left">
              {/* Title */}
              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 leading-[1.15]">
                {dynamicSettings.hero_title_1 || "Keselamatan Praktikum"}{" "}
                <span className="text-red-600">
                  {dynamicSettings.hero_title_2 || "Prioritas Utama di Lab Listrik"}
                </span>
              </h1>

              {/* Description */}
              <p className="mx-auto md:mx-0 max-w-xl text-base sm:text-lg text-zinc-600 leading-relaxed">
                {dynamicSettings.hero_description ||
                  "Platform digital K3 Teknik Listrik Polban untuk memastikan setiap prosedur praktikum dilakukan aman, terstandarisasi, dan tercatat."}
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 pt-2">
                <Button
                  type="button"
                  size="lg"
                  onClick={() => setIsScannerOpen(true)}
                  className="min-h-[44px] w-full sm:w-auto rounded-[var(--radius)] bg-red-600 px-7 text-white hover:bg-red-700 active:bg-red-800 shadow-sm font-semibold"
                >
                  <QrCode className="mr-2 h-5 w-5" aria-hidden="true" />
                  Scan QR Lab
                </Button>
                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  className="min-h-[44px] w-full sm:w-auto rounded-[var(--radius)] border-zinc-300 bg-white px-7 text-zinc-800 hover:border-red-300 hover:bg-red-50 hover:text-red-700 font-semibold"
                  onClick={() => scrollToId("labs")}
                >
                  <Microscope className="mr-2 h-5 w-5" aria-hidden="true" />
                  Lihat Praktikum
                </Button>
              </div>
            </div>

            {/* Right Side — Document Downloads & Logbook */}
            <div className="relative lg:pl-8">
              <div className="relative mx-auto w-full max-w-md md:ml-auto">
                <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-sm">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div>
                      <p className="text-xs font-semibold text-red-700">Dokumen Resmi K3</p>
                      <h2 className="font-heading text-xl font-bold text-zinc-900 mt-0.5">
                        Panduan & Izin Kerja
                      </h2>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        if (!user) {
                          document.cookie = `intended_url=${encodeURIComponent('/?export=1')}; path=/; max-age=3600`;
                          window.location.href = '/login';
                          return;
                        }
                        setShowExportModal(true);
                      }}
                      className="min-h-[40px] border-red-200 bg-red-50 text-red-700 hover:bg-red-600 hover:text-white font-semibold"
                    >
                      <Download className="mr-1.5 h-4 w-4" aria-hidden="true" />
                      Ekspor Logbook
                    </Button>
                  </div>

                  <div className="space-y-3">
                    {dynamicFiles.length > 0 ? (
                      dynamicFiles.map((file: any) => (
                        <a
                          key={file.id}
                          href={file.path.startsWith('http') ? file.path : `/storage/${file.path}`}
                          download={file.filename || file.title}
                          className="block group"
                        >
                          <div className="flex items-center gap-4 p-4 rounded-2xl bg-secondary/50 border border-border/50 hover:bg-primary/5 hover:border-primary/20 transition-all duration-300">
                            <div className="w-12 h-12 rounded-xl bg-white dark:bg-gray-800 flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
                              <FileText className="w-6 h-6" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-bold text-foreground">{file.title}</p>
                              <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-0.5">{file.category || 'Download PDF'}</p>
                            </div>
                            <Download className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                          </div>
                        </a>
                      ))
                    ) : (
                      <>
                        <a
        href="https://drive.google.com/drive/folders/1ZaFx03DY3kgpv4hqVHIU2WP37tETQc7P"
        target="_blank"
        rel="noopener noreferrer"
        className="block group"
      >
        <div className="flex items-center gap-4 p-4 rounded-2xl bg-secondary/50 border border-border/50 hover:bg-primary/5 hover:border-primary/20 transition-all duration-300">
          <div className="w-12 h-12 rounded-xl bg-white dark:bg-gray-800 flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
            <FileText className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-foreground">SOP K3 Laboratorium</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-0.5">Buka Folder Google Drive</p>
          </div>
          <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
        </div>
      </a>

                        <a
                          href="https://drive.google.com/drive/folders/1qwNeWsdpJzmA4t9QLQOiKfHF9elUwkui"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block group"
                        >
                          <div className="flex items-center gap-4 p-4 rounded-2xl bg-secondary/50 border border-border/50 hover:bg-primary/5 hover:border-primary/20 transition-all duration-300">
                            <div className="w-12 h-12 rounded-xl bg-white dark:bg-gray-800 flex items-center justify-center text-amber-500 shadow-sm group-hover:scale-110 transition-transform">
                              <Shield className="w-6 h-6" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-bold text-foreground">Work Permit</p>
                              <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-0.5">Izin Kerja Lab</p>
                            </div>
                            <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                          </div>
                        </a>
                      </>
                    )}
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features */}
      <section className="py-12 md:py-16 bg-[#F8FAFC] border-b border-zinc-200/80">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {dynamicFeatures.map((feature: any, index: number) => (
              <div
                key={index}
                className="flex items-start gap-4 p-5 rounded-xl bg-white border border-zinc-200 hover:border-red-300 transition-colors"
              >
                <div className="w-10 h-10 shrink-0 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center text-red-600">
                  {typeof feature.icon === 'string' ? (
                    <Shield className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <feature.icon className="w-5 h-5" aria-hidden="true" />
                  )}
                </div>
                <div className="space-y-1">
                  <h3 className="font-heading text-base font-semibold text-zinc-900">{feature.title}</h3>
                  <p className="text-zinc-600 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-14 md:py-18 bg-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid md:grid-cols-[minmax(0,2fr)_minmax(0,1.5fr)] gap-10 items-start">
            <div>
              <p className="text-xs font-semibold text-red-700 mb-2">
                Alur Penggunaan
              </p>
              <h2 className="font-heading text-2xl md:text-3xl font-bold mb-3 tracking-tight text-zinc-900">
                Mulai praktikum dengan langkah terstandarisasi
              </h2>
              <p className="text-sm md:text-base text-zinc-600 max-w-xl">
                Sistem ini memastikan mahasiswa memeriksa instruksi keselamatan dan kelengkapan alat sebelum praktikum dimulai.
              </p>

              <div className="mt-6 space-y-3">
                {dynamicSteps.map((step: any) => (
                  <div
                    key={step.id || step.step}
                    className="flex gap-4 p-4 rounded-xl border border-zinc-200 bg-white hover:border-red-300 transition-colors"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-700 font-numeric font-bold text-sm border border-red-200/70">
                      {step.step_number || step.step}
                    </div>
                    <div className="space-y-1">
                      <p className="font-heading font-semibold text-sm md:text-base text-zinc-900">{step.title}</p>
                      <p className="text-xs md:text-sm text-zinc-600">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="rounded-xl bg-[#F8FAFC] p-6 border border-zinc-200 space-y-4">
              <p className="text-xs font-semibold text-red-700">
                Praktikum Siap Diakses
              </p>
              {nextPracticum ? (
                <>
                  <p className="font-heading text-base font-bold text-zinc-900">
                    {nextPracticum.title}
                  </p>
                  <p className="text-xs text-zinc-600">
                    {nextPracticum.course?.name || 'Mata kuliah'} ·{" "}
                    {nextPracticum.course?.lab?.name || 'Laboratorium'}
                  </p>
                  <p className="text-xs text-zinc-600">
                    Praktikum ini dapat langsung Anda buka dari daftar atau dengan memindai QR laboratorium.
                  </p>
                  <Link
                    to={`/practicum/${nextPracticum.id}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-red-700 hover:text-red-800"
                  >
                    Buka Praktikum <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </>
              ) : (
                <p className="text-xs text-zinc-600">
                  Praktikum akan muncul di sini ketika data sudah tersedia.
                </p>
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* Safety Videos */}
      {featuredVideo && (
        <section id="videos" className="py-14 md:py-16 bg-[#F8FAFC] border-y border-zinc-200/80">
    <div className="container mx-auto max-w-7xl px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">
            Video Keselamatan
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
            Panduan visual prosedur keselamatan kerja di laboratorium
            </p>
        </div>
        </div>

        {/* Grid 3 kolom untuk layar medium ke atas - SEMUA 7 VIDEO */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">

        {/* Video 1 - Original 1 */}
        <article className="rounded-2xl overflow-hidden bg-card border border-border shadow-sm">
            <div className="aspect-video bg-black">
            <iframe
                src="https://www.youtube.com/embed/ccSNDVam8YU"
                title="Panduan Keselamatan Umum Lab"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
            />
            </div>
            <div className="p-4">
            <h3 className="text-lg font-bold mb-1">Panduan Keselamatan Umum Lab</h3>
            <p className="text-muted-foreground text-sm">Prosedur dasar keselamatan kerja di laboratorium</p>
            </div>
        </article>

        {/* Video 2 - Original 2 */}
        <article className="rounded-2xl overflow-hidden bg-card border border-border shadow-sm">
            <div className="aspect-video bg-black">
            <iframe
                src="https://www.youtube.com/embed/T0uzHiQ96Fw"
                title="Panduan Keselamatan Lanjutan"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
            />
            </div>
            <div className="p-4">
            <h3 className="text-lg font-bold mb-1">Panduan Keselamatan Lanjutan</h3>
            <p className="text-muted-foreground text-sm">Teknik keselamatan tingkat lanjut di laboratorium</p>
            </div>
        </article>

        {/* Video 3 - Safety Induction */}
        <article className="rounded-2xl overflow-hidden bg-card border border-border shadow-sm">
            <div className="aspect-video bg-black">
            <iframe
                src="https://www.youtube.com/embed/K7SSCLHwiqQ"
                title="Safety Induction Laboratorium"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
            />
            </div>
            <div className="p-4">
            <h3 className="text-lg font-bold mb-1">Safety Induction Laboratorium</h3>
            <p className="text-muted-foreground text-sm">Pengenalan prosedur keselamatan di lab mesin listrik</p>
            </div>
        </article>

        {/* Video 4 - Tanggap Darurat Gempa */}
        <article className="rounded-2xl overflow-hidden bg-card border border-border shadow-sm">
            <div className="aspect-video bg-black">
            <iframe
                src="https://www.youtube.com/embed/HbjvYaLVQgw"
                title="Tanggap Darurat Gempa Bumi"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
            />
            </div>
            <div className="p-4">
            <h3 className="text-lg font-bold mb-1">Tanggap Darurat Gempa Bumi</h3>
            <p className="text-muted-foreground text-sm">Prosedur evakuasi dan keselamatan saat gempa bumi</p>
            </div>
        </article>

        {/* Video 5 - Tubuh Terjepit */}
        <article className="rounded-2xl overflow-hidden bg-card border border-border shadow-sm">
            <div className="aspect-video bg-black">
            <iframe
                src="https://www.youtube.com/embed/MlKFg9uxlyI"
                title="Tanggap Darurat Tubuh Terjepit"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
            />
            </div>
            <div className="p-4">
            <h3 className="text-lg font-bold mb-1">Tanggap Darurat Tubuh Terjepit</h3>
            <p className="text-muted-foreground text-sm">Penanganan pertama saat tubuh terjepit mesin</p>
            </div>
        </article>

        {/* Video 6 - Pencegahan Kecelakaan */}
        <article className="rounded-2xl overflow-hidden bg-card border border-border shadow-sm">
            <div className="aspect-video bg-black">
            <iframe
                src="https://www.youtube.com/embed/GFkkfO1Xi7s"
                title="Pencegahan Kecelakaan Kerja"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
            />
            </div>
            <div className="p-4">
            <h3 className="text-lg font-bold mb-1">Pencegahan Kecelakaan Kerja</h3>
            <p className="text-muted-foreground text-sm">Langkah antisipasi kecelakaan di area kerja</p>
            </div>
        </article>

        {/* Video 7 - Penggunaan APD */}
        <article className="rounded-2xl overflow-hidden bg-card border border-border shadow-sm">
            <div className="aspect-video bg-black">
            <iframe
                src="https://www.youtube.com/embed/18-Ykh-Z6Zk"
                title="Penggunaan APD"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
            />
            </div>
            <div className="p-4">
            <h3 className="text-lg font-bold mb-1">Penggunaan APD (Alat Pelindung Diri)</h3>
            <p className="text-muted-foreground text-sm">Panduan lengkap penggunaan APD yang benar</p>
            </div>
        </article>
        </div>
    </div>
        </section>
      )}

      {/* Labs Grid */}
      <main id="labs" className="mx-auto max-w-[1280px] px-4 sm:px-6 py-14 md:py-16 bg-white">
        <div className="text-center mb-10">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold mb-3 tracking-tight text-zinc-900">
            Pilih Laboratorium
          </h2>
          <p className="text-zinc-600 text-base md:text-lg max-w-2xl mx-auto">
            Pilih laboratorium untuk memulai praktikum dengan instruksi keselamatan kerja
          </p>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-red-600 mb-3" aria-hidden="true" />
            <p className="text-sm text-zinc-600">Memuat daftar laboratorium...</p>
          </div>
        ) : error ? (
          <div className="mx-auto max-w-md rounded-xl border border-red-200 bg-red-50 p-6 text-center">
            <AlertTriangle className="mx-auto h-7 w-7 text-red-700 mb-2" aria-hidden="true" />
            <p className="font-heading text-sm font-semibold text-red-900">Gagal memuat daftar laboratorium</p>
            <p className="mt-1 text-xs text-red-800">Silakan muat ulang halaman atau periksa koneksi Anda.</p>
          </div>
        ) : displayedLabs.length === 0 ? (
          <div className="mx-auto max-w-md rounded-xl border border-zinc-200 bg-[#F8FAFC] p-6 text-center">
            <FlaskConical className="mx-auto h-7 w-7 text-zinc-400 mb-2" aria-hidden="true" />
            <p className="font-heading text-sm font-semibold text-zinc-800">Belum ada laboratorium tersedia</p>
            <p className="mt-1 text-xs text-zinc-600">Data laboratorium akan muncul setelah ditambahkan oleh admin.</p>
          </div>
        ) : (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {displayedLabs.map((lab: any) => {
              const IconComponent = iconMap[lab.code] || Beaker;
              return (
                <Link key={lab.id} to={`/lab/${lab.id}`} className="block group">
                  <article className="rounded-xl bg-white transition-all duration-200 h-full border border-zinc-200 hover:border-red-300 hover:shadow-md overflow-hidden flex flex-col">
                    {/* Lab Image */}
                    <div className="aspect-[16/9] w-full overflow-hidden relative bg-zinc-100">
                      {lab.image_url ? (
                        <img
                          src={lab.image_url}
                          alt={lab.name}
                          width={640}
                          height={360}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full bg-red-50/60 flex items-center justify-center">
                          <IconComponent className="w-12 h-12 text-red-300" aria-hidden="true" />
                        </div>
                      )}
                      <div className="absolute top-3 right-3">
                        <Badge className="bg-red-50 text-red-700 border border-red-200 font-semibold text-xs px-2.5 py-0.5">
                          {lab.code}
                        </Badge>
                      </div>
                    </div>

                    <div className="p-5 flex flex-col flex-1 gap-4">
                      <div className="space-y-1.5">
                        <h3 className="font-heading text-lg font-bold text-zinc-900 group-hover:text-red-600 transition-colors leading-snug">
                          {lab.name}
                        </h3>
                        <p className="text-zinc-600 text-sm line-clamp-2 leading-relaxed">
                          {lab.description}
                        </p>
                      </div>

                      <div className="pt-3 mt-auto border-t border-zinc-100 flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-600 font-numeric">
                          <Users className="w-3.5 h-3.5 text-red-600" aria-hidden="true" />
                          Kapasitas: {lab.capacity}
                        </div>
                        <div className="text-xs font-semibold text-red-700 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                          Pilih Lab <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </div>
                      </div>
                    </div>
                  </article>
                </Link>
              );
            })}
          </section>
        )}
      </main>

      {/* Random Practicums */}
      {randomPracticums.length > 0 && (
        <section className="py-14 md:py-16 bg-[#F8FAFC] border-t border-zinc-200/80">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-heading text-2xl font-bold tracking-tight text-zinc-900">
                Praktikum Terbaru
              </h2>
              <Button variant="ghost" className="text-red-700 hover:text-red-800 hover:bg-red-50 min-h-[44px]" asChild>
                <Link to="/practicums">
                  Lihat Semua <BookOpen className="ml-2 w-4 h-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedPracticums.map((practicum: any) => (
                <Link key={practicum.id} to={`/practicum/${practicum.id}`}>
                  <article className="group rounded-xl bg-white border border-zinc-200 hover:border-red-300 hover:shadow-md transition-all duration-200 p-5 h-full flex flex-col">
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="w-10 h-10 shrink-0 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center text-red-600">
                        <FlaskConical className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-medium text-red-700 bg-red-50 border border-red-200/70 px-2.5 py-0.5 rounded-md">
                        {practicum.course?.lab?.name || 'Lab Listrik'}
                      </span>
                    </div>
                    <h3 className="font-heading font-semibold text-base text-zinc-900 mb-1.5 group-hover:text-red-600 transition-colors line-clamp-2">
                      {practicum.title}
                    </h3>
                    <p className="text-sm text-zinc-600 line-clamp-2 mb-4 flex-1">
                      {practicum.course?.name}
                    </p>
                    <div className="text-xs font-semibold text-red-700 flex items-center gap-1 pt-3 border-t border-zinc-100">
                      Mulai Praktikum <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-zinc-200 pb-24 lg:pb-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-3">
                <img
                  src="/images/LOGO_JTE.png"
                  alt="K3 Lab System"
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-lg object-contain"
                />
                <span className="font-heading font-bold text-lg text-zinc-900">K3 Lab Listrik Polban</span>
              </div>
              <p className="text-zinc-600 text-sm leading-relaxed">
                Platform instruksi keselamatan kerja laboratorium Jurusan Teknik Elektro Politeknik Negeri Bandung.
              </p>
            </div>

            <div>
              <h3 className="font-heading font-semibold mb-3 text-zinc-900">Laboratorium</h3>
              <ul className="space-y-2 text-sm text-zinc-600">
                {labs.map((lab: any) => (
                  <li key={lab.id}>
                    <Link to={`/lab/${lab.id}`} className="hover:text-red-600 transition-colors">
                      {lab.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-heading font-semibold mb-3 text-zinc-900">Informasi</h3>
              <ul className="space-y-2 text-sm text-zinc-600">
                <li><a href="/dokumentasi" className="hover:text-red-600 transition-colors">Pusat Bantuan & Dokumentasi</a></li>
                <li><a href="/about" className="hover:text-red-600 transition-colors">Tentang Sistem K3</a></li>
                <li><a href="/login" className="hover:text-red-600 transition-colors">Masuk Portal</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-zinc-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
            <p>&copy; 2026 K3 Lab System - Jurusan Teknik Elektro Polban.</p>
            <p>
              Developed by{" "}
              <a
                href="https://jejak-zaidan.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-zinc-700 hover:text-red-600 transition-colors underline"
              >
                Jejak Creative
              </a>
            </p>
          </div>
        </div>
      </footer>

      <K3MobileBottomNav user={user} onOpenScanner={() => setIsScannerOpen(true)} />
      <QRScannerModal isOpen={isScannerOpen} onClose={() => setIsScannerOpen(false)} />

      <ExportLogbookModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
      />
    </div>
  );
};

export default Labs;
