import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Navbar } from "@/Components/Navbar";
import { Beaker, FlaskConical, Microscope, Shield, BookOpen, CheckCircle2, FileText, Download, Users, ChevronRight, Zap, Lock } from "lucide-react";
import { Badge } from "@spa/components/ui/badge";
import { Button } from "@spa/components/ui/button";
import DarkVeil from "@spa/components/backgrounds/DarkVeil";
import ExportLogbookModal from "@spa/components/ExportLogbookModal";
import { authApi, labsApi, practicumsApi, contentApi } from "@spa/lib/api";
import { useQuery } from "@tanstack/react-query";
import { ExternalLink } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@spa/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@spa/components/ui/avatar";
import { LogOut, Settings, LayoutDashboard } from "lucide-react";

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
    <div className="min-h-screen bg-background scroll-smooth font-sans text-foreground">
      <Navbar isSPA onScrollToId={scrollToId} />


      {/* Hero Section — K3/Index.tsx style */}
      <header id="hero" className="relative isolate overflow-hidden min-h-screen flex items-center justify-center pt-16 md:pt-0">
        {/* DarkVeil Background */}
        <div className="absolute inset-0 -z-10 bg-background overflow-hidden">
          <DarkVeil hueShift={234} className="w-full h-full opacity-[0.80] mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background pointer-events-none" />
        </div>

        <div className="relative container mx-auto max-w-7xl px-4">
          <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="space-y-8">
              {/* Badge */}
              <div className="flex justify-center md:justify-start mt-10 md:mt-0">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary border border-primary/20">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  {dynamicSettings.hero_badge || "Sistem K3 Terintegrasi"}
                </div>
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
                {dynamicSettings.hero_title_1 || "Keselamatan Anda"} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/70">
                  {dynamicSettings.hero_title_2 || "Prioritas Utama Kami"}
                </span>
              </h1>

              {/* Description */}
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                {dynamicSettings.hero_description || "Platform digital untuk memastikan setiap prosedur praktikum di laboratorium dilakukan dengan aman, terstandarisasi, dan tercatat."}
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-6 md:mt-0">
                <Button
                  size="lg"
                  onClick={() => {
                    if (!user) {
                      // Set intended URL for post-login redirect
                      document.cookie = `intended_url=${encodeURIComponent('/?export=1')}; path=/; max-age=3600`;
                      window.location.href = '/login';
                      return;
                    }
                    setShowExportModal(true);
                  }}
                  className="bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20 px-8 w-full sm:w-auto"
                >
                  <Download className="mr-2 w-5 h-5" />
                  Ekspor Logbook
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-input bg-background hover:bg-accent hover:text-accent-foreground px-8 w-full sm:w-auto"
                  onClick={() => scrollToId("labs")}
                >
                  <Microscope className="mr-2 w-5 h-5" />
                  Jelajahi Lab
                </Button>
              </div>
            </div>

            {/* Right Side — Document Downloads */}
            <div className="relative mt-8 md:mt-0 lg:pl-10">
              <div className="relative w-full max-w-md ml-auto">
                <div className="rounded-[2.5rem] bg-card border border-border/50 backdrop-blur-xl p-10 shadow-2xl relative z-10 overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                  <p className="text-xs font-bold tracking-[0.2em] text-primary uppercase mb-6">
                    Dokumen K3
                  </p>
                  <h3 className="text-2xl font-bold text-foreground mb-8 leading-tight">
                    Panduan & <br />Izin Kerja Resmi
                  </h3>

                  <div className="space-y-4">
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

                {/* Decorative blobs */}
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary/10 rounded-full blur-[80px] -z-10 animate-pulse"></div>
                <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-amber-500/10 rounded-full blur-[80px] -z-10 animate-pulse" style={{ animationDelay: '1s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features — K3/Index.tsx style */}
      <section className="py-16 bg-background">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {dynamicFeatures.map((feature: any, index: number) => (
              <div
                key={index}
                className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl bg-card hover:bg-muted/50 transition-colors border border-border/50"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  {typeof feature.icon === 'string' ? (
                    <Shield className="w-6 h-6" />
                  ) : (
                    <feature.icon className="w-6 h-6" />
                  )}
                </div>
                <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-16 bg-background border-t border-border/50">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid md:grid-cols-[minmax(0,2fr)_minmax(0,1.5fr)] gap-10 items-start">
            <div>
              <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase mb-2">
                Alur penggunaan
              </p>
              <h2 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight">
                Mulai praktikum dengan tiga langkah sederhana
              </h2>
              <p className="text-sm md:text-base text-muted-foreground max-w-xl">
                Sistem ini dirancang agar mahasiswa tidak melewatkan instruksi keselamatan penting sebelum
                praktikum dimulai.
              </p>

              <div className="mt-6 space-y-4">
                {dynamicSteps.map((step: any) => (
                  <div
                    key={step.id || step.step}
                    className="flex gap-4 p-4 rounded-2xl border border-border/50 hover:border-border hover:bg-muted/50 transition-all duration-300"
                  >
                    <div className="flex flex-col items-center">
                      <span className="text-xs font-semibold text-primary">Langkah</span>
                      <span className="text-lg font-bold text-foreground">{step.step_number || step.step}</span>
                    </div>
                    <div className="space-y-1">
                      <p className="font-semibold text-small md:text-base">{step.title}</p>
                      <p className="text-xs md:text-sm text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="rounded-3xl bg-card shadow-sm p-6 border border-border/50 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Highlight hari ini
              </p>
              {nextPracticum ? (
                <>
                  <p className="text-sm md:text-base font-semibold text-foreground">
                    {nextPracticum.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {nextPracticum.course?.name || 'Mata kuliah'} ·{" "}
                    {nextPracticum.course?.lab?.name || 'Laboratorium'}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Praktikum ini dapat langsung Anda mulai dengan memilihnya dari daftar.
                  </p>
                </>
              ) : (
                <p className="text-xs text-muted-foreground">
                  Praktikum akan muncul di sini ketika data sudah tersedia.
                </p>
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* Safety Videos — K3/Index.tsx style */}
      {featuredVideo && (
        <section id="videos" className="py-16 bg-muted/20">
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

      {/* Labs Grid — K3/Index.tsx style */}
      <main id="labs" className="container mx-auto max-w-7xl px-4 py-16 border-t border-border/50">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
            Pilih Laboratorium
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Pilih laboratorium untuk memulai praktikum dengan instruksi keselamatan kerjaas
          </p>
        </div>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {displayedLabs.map((lab: any) => {
            const IconComponent = iconMap[lab.code] || Beaker;
            return (
              <Link key={lab.id} to={`/lab/${lab.id}`} className="block group">
                <article className="rounded-3xl bg-card hover:bg-muted/50 transition-all duration-300 h-full border border-border/50 hover:border-primary/50 cursor-pointer overflow-hidden group shadow-sm hover:shadow-xl hover:shadow-primary/5">
                  {/* Lab Image */}
                  <div className="aspect-[16/9] w-full overflow-hidden relative">
                    {lab.image_url ? (
                      <img
                        src={lab.image_url}
                        alt={lab.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full bg-primary/5 flex items-center justify-center">
                        <IconComponent className="w-12 h-12 text-primary/20" />
                      </div>
                    )}
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-background/80 backdrop-blur-md text-foreground border-border/50 font-black text-[9px] uppercase tracking-widest px-3 py-1">
                        {lab.code}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col gap-4">
                    <div className="space-y-2">
                      <h2 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors leading-tight">
                        {lab.name}
                      </h2>
                      <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
                        {lab.description}
                      </p>
                    </div>

                    <div className="pt-4 mt-auto border-t border-border/30 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
                        <Users className="w-3.5 h-3.5 text-primary" />
                        Kapasitas: {lab.capacity}
                      </div>
                      <div className="text-xs font-black text-primary flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        PILIH LAB <ChevronRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            );
          })}
        </section>

        {/* Show 'Lihat Semua' button if there are more than 6 labs */}
        {labs.length > 6 && (
          <div className="flex justify-center">
            <Button variant="outline" size="lg" asChild>
              <Link to="/labs">Lihat Semua Laboratorium</Link>
            </Button>
          </div>
        )}
      </main>

      {/* Random Practicums — K3/Index.tsx style */}
      {randomPracticums.length > 0 && (
        <section className="container mx-auto max-w-7xl px-4 py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold tracking-tight">
              Praktikum Terbaru
            </h2>
            <Button variant="ghost" className="text-primary hover:text-primary/80" asChild>
              <Link to="/practicums">
                Lihat Semua <BookOpen className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedPracticums.map((practicum: any) => (
              <Link key={practicum.id} to={`/practicum/${practicum.id}`}>
                <article className="group rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 p-5 h-full hover:shadow-lg hover:shadow-primary/5">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <FlaskConical className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium text-muted-foreground bg-secondary px-2 py-1 rounded-md">
                      {practicum.course?.lab?.name}
                    </span>
                  </div>
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {practicum.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    {practicum.course?.name}
                  </p>
                  <div className="text-xs font-medium text-primary flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Mulai Praktikum <CheckCircle2 className="w-3 h-3" />
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Footer — Clean neutral style matching K3 pattern */}
      <footer className="bg-card border-t border-border mt-20">
        <div className="container mx-auto max-w-7xl px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img
                  src="/images/logo.png"
                  alt="K3 Lab System"
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <span className="font-bold text-lg text-foreground">K3 Lab System</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Platform instruksi keselamatan kerja laboratorium untuk mahasiswa universitas.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-foreground">Laboratorium</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {labs.map((lab: any) => (
                  <li key={lab.id}>
                    <Link to={`/lab/${lab.id}`} className="hover:text-primary transition-colors">
                      {lab.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-foreground">Informasi</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Panduan Pengguna</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Kontak Kami</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 space-y-4">
            <div className="text-center text-sm text-muted-foreground">
              <p>&copy; 2025 K3 Lab System. Sistem Instruksi Keselamatan Kerja Laboratorium.</p>
            </div>
            <div className="text-center text-xs text-muted-foreground/70">
              <p>
                Developed with ❤️ by{" "}
                <a
                  href="https://jejak-zaidan.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:text-primary transition-colors underline"
                >
                  Jejak Creative
                </a>
                {" "}© 2025
              </p>
            </div>
          </div>
        </div>
      </footer>

      <ExportLogbookModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
      />
    </div>
  );
};

export default Labs;
