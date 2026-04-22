import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Beaker, FlaskConical, Microscope, Shield, BookOpen, CheckCircle2, QrCode, FileText, Download } from "lucide-react";
import { Button } from "@spa/components/ui/button";
import QRScanner from "@spa/components/QRScanner";
import { labsApi, practicumsApi } from "@spa/lib/api";
import { useQuery } from "@tanstack/react-query";

const iconMap: Record<string, any> = {
  Beaker,
  FlaskConical,
  Microscope,
  Shield,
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
    title: "Pindai QR di laboratorium",
    description: "Gunakan kamera ponsel untuk memindai QR di pintu lab atau meja praktikum.",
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
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  const totalLabs = labs.length;
  const totalPracticumsPreview = randomPracticums.length;

  // Show only first 6 items
  const displayedLabs = labs.slice(0, 6);
  const displayedPracticums = randomPracticums.slice(0, 6);
  const nextPracticum = displayedPracticums[0];
  const [featuredVideo, ...otherVideos] = safetyVideos;

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleQRScanSuccess = (decodedText: string) => {
    console.log("QR Code scanned:", decodedText);

    // Cek apakah QR mengarah ke halaman praktikum
    const practicumMatch = decodedText.match(/\/practicum\/(\d+)/);
    if (practicumMatch) {
      const practicumId = practicumMatch[1];
      navigate(`/practicum/${practicumId}`);
      return;
    }

    // Atau ke halaman lab
    const labMatch = decodedText.match(/\/lab\/(\d+)/);
    if (labMatch) {
      const labId = labMatch[1];
      navigate(`/lab/${labId}`);
    }
  };

  return (
    <div className="min-h-screen bg-background scroll-smooth">
      {/* Navbar */}
      <nav
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-rose-50/95 backdrop-blur-xl border-b border-rose-100/80 shadow-sm"
            : "bg-transparent border-transparent"
        }`}
      >
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-3">
              <img
                src="/images/logo.png"
                alt="K3 Lab System"
                className="w-9 h-9 rounded-xl object-cover shadow-glow"
              />
              <span
                className={`font-semibold text-base md:text-lg tracking-tight ${
                  isScrolled ? "text-foreground" : "text-white"
                }`}
              >
                K3 Lab System
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-8 text-xs md:text-sm font-medium">
              <button
                type="button"
                onClick={() => scrollToId("hero")}
                className={`transition-colors ${
                  isScrolled
                    ? "text-muted-foreground hover:text-rose-600"
                    : "text-white/80 hover:text-white"
                }`}
              >
                Beranda
              </button>
              <button
                type="button"
                onClick={() => scrollToId("how-it-works")}
                className={`transition-colors ${
                  isScrolled
                    ? "text-muted-foreground hover:text-rose-600"
                    : "text-white/80 hover:text-white"
                }`}
              >
                Cara Kerja
              </button>
              <button
                type="button"
                onClick={() => scrollToId("labs")}
                className={`transition-colors ${
                  isScrolled
                    ? "text-muted-foreground hover:text-rose-600"
                    : "text-white/80 hover:text-white"
                }`}
              >
                Laboratorium
              </button>
              <button
                type="button"
                onClick={() => scrollToId("videos")}
                className={`transition-colors ${
                  isScrolled
                    ? "text-muted-foreground hover:text-rose-600"
                    : "text-white/80 hover:text-white"
                }`}
              >
                Video Safety
              </button>
            </div>

            <div className="flex items-center gap-3">
              <Button
                size="sm"
                variant="outline"
                className={`hidden sm:inline-flex text-xs md:text-sm ${
                  isScrolled
                    ? "border border-rose-200 text-rose-600 hover:bg-rose-50"
                    : "border border-white/80 text-white hover:bg-white/10"
                }`}
                onClick={() => setShowQRScanner(true)}
              >
                <QrCode className="mr-2 w-4 h-4" />
                Pindai QR
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="hero" className="relative overflow-hidden pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-500 via-rose-400 to-amber-200 opacity-95" />
        <div className="absolute -top-32 -right-40 w-80 h-80 rounded-full bg-white/25 blur-3xl opacity-70" />
        <div className="absolute -bottom-40 -left-24 w-72 h-72 rounded-full bg-rose-300/50 blur-3xl opacity-70" />

        <div className="relative container mx-auto max-w-7xl px-4 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="space-y-6 text-primary-foreground">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium shadow-sm backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                <span>Instruksi keselamatan berbasis QR untuk setiap praktikum</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Satu halaman,<br />
                semua panduan<br />
                K3 laboratorium.
              </h1>

              <p className="text-sm md:text-base lg:text-lg text-primary-foreground/90 max-w-xl">
              Mulai praktikum lebih percaya diri, Akses Instruksi K3,
                Logbook Praktikum dan Checklist K3 dalam tampilan
                modern dan mudah dipahami
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button
                  size="lg"
                  onClick={() => setShowQRScanner(true)}
                  className="bg-white text-rose-600 hover:bg-rose-50 shadow-glow font-semibold"
                >
                  <QrCode className="mr-2 w-5 h-5" />
                  Pindai QR di Laboratorium
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white/70 bg-white/10 text-white hover:bg-white hover:text-rose-600 font-semibold transition-all"
                  onClick={() => scrollToId("labs")}
                >
                  Jelajahi Laboratorium
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 text-xs md:text-sm">
                <div className="rounded-xl bg-white/15 px-3 py-3 backdrop-blur-sm">
                  <p className="font-semibold text-base">{totalLabs}+</p>
                  <p className="text-primary-foreground/80">Laboratorium terdaftar</p>
                </div>
                <div className="rounded-xl bg-white/15 px-3 py-3 backdrop-blur-sm">
                  <p className="font-semibold text-base">{totalPracticumsPreview}+</p>
                  <p className="text-primary-foreground/80">Praktikum tersedia</p>
                </div>
                <div className="rounded-xl bg-white/15 px-3 py-3 backdrop-blur-sm">
                  <p className="font-semibold text-base">Digital</p>
                  <p className="text-primary-foreground/80">Logbook & instruksi K3</p>
                </div>
              </div>

              {/* Download Dokumen K3 */}
              <div className="flex flex-col sm:flex-row gap-3 pt-6">
                <a
                  href="/images/SOP_Praktikum_Lab_Instalasi.pdf"
                  download="SOP_Praktikum_Lab_Instalasi.pdf"
                  className="inline-flex"
                >
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full sm:w-auto border-2 border-white/70 bg-white/10 text-white hover:bg-white hover:text-rose-600 font-medium transition-all"
                  >
                    <FileText className="mr-2 w-4 h-4" />
                    Download SOP Praktikum
                  </Button>
                </a>
                <a
                  href="/images/WorkPermit_Lab_Listrik_Polban.pdf"
                  download="WorkPermit_Lab_Listrik_Polban.pdf"
                  className="inline-flex"
                >
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full sm:w-auto border-2 border-white/70 bg-white/10 text-white hover:bg-white hover:text-rose-600 font-medium transition-all"
                  >
                    <Download className="mr-2 w-4 h-4" />
                    Download Work Permit
                  </Button>
                </a>
              </div>
            </div>

            <div className="relative mt-8 md:mt-0">
              <div className="relative ml-auto w-full max-w-md">
                <div className="rounded-3xl bg-white/15 border border-white/30 backdrop-blur-xl shadow-2xl p-6 space-y-4">
                  <p className="text-xs font-semibold tracking-[0.2em] text-rose-500 uppercase">
                    Alur praktikum
                  </p>
                  <h2 className="text-lg md:text-xl font-semibold text-foreground">
                    Ikuti praktikum dengan langkah yang terarah
                  </h2>
                  <ul className="space-y-3 text-sm text-foreground/80">
                    <li className="flex gap-2">
                      <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-rose-400" />
                      <span>Pindai QR di depan lab atau meja praktikum.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-rose-400" />
                      <span>Baca instruksi K3 dan lakukan checklist peralatan.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-rose-400" />
                      <span>Catat progres dan kehadiran melalui logbook digital.</span>
                    </li>
                  </ul>
                </div>

                {nextPracticum && (
                  <div className="absolute -bottom-10 -left-6 w-56 rounded-2xl bg-white shadow-xl border border-rose-100 p-4 space-y-2 hover:-translate-y-1 transition-transform duration-300">
                    <p className="text-xs font-medium text-rose-500 uppercase tracking-wide">
                      Praktikum siap dijalankan
                    </p>
                    <p className="text-sm font-semibold text-foreground line-clamp-2">
                      {nextPracticum.title}
                    </p>
                    <p className="text-[11px] text-muted-foreground line-clamp-1">
                      {nextPracticum.course?.name || 'Mata kuliah'} ·{" "}
                      {nextPracticum.course?.lab?.name || 'Laboratorium'}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features */}
      <section className="py-16 bg-rose-50/60">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center space-y-4 p-6 rounded-xl bg-white shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300 border border-rose-100"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-rose-500 to-amber-300 flex items-center justify-center shadow-glow">
                  <feature.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-16 bg-background">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid md:grid-cols-[minmax(0,2fr)_minmax(0,1.5fr)] gap-10 items-start">
            <div>
              <p className="text-xs font-semibold tracking-[0.25em] text-rose-500 uppercase mb-2">
                Alur penggunaan
              </p>
              <h2 className="text-2xl md:text-3xl font-bold mb-3">
                Mulai praktikum dengan tiga langkah sederhana
              </h2>
              <p className="text-sm md:text-base text-muted-foreground max-w-xl">
                Sistem ini dirancang agar mahasiswa tidak melewatkan instruksi keselamatan penting sebelum
                praktikum dimulai.
              </p>

              <div className="mt-6 space-y-4">
                {howItWorksSteps.map((step) => (
                  <div
                    key={step.step}
                    className="flex gap-4 p-4 rounded-2xl border border-border/60 hover:border-rose-200 hover:bg-rose-50/70 transition-all duration-300"
                  >
                    <div className="flex flex-col items-center">
                      <span className="text-xs font-semibold text-rose-500">Langkah</span>
                      <span className="text-lg font-bold text-foreground">{step.step}</span>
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

            <aside className="rounded-3xl bg-card shadow-card p-6 border border-rose-100/80 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-500">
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
                    Praktikum ini dapat langsung Anda mulai dengan memindai QR atau memilihnya dari daftar.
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

      {/* Safety Videos */}
      <section id="videos" className="py-16 bg-background border-t border-border/60">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-10 space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold mb-1 bg-gradient-hero bg-clip-text text-transparent">
              Safety Induction Video
            </h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">
              Tonton video berikut sebelum memulai praktikum untuk memahami prosedur keselamatan kerja di laboratorium.
            </p>
          </div>
          <div className="flex justify-center">
            {featuredVideo && (
              <article className="group rounded-3xl bg-neutral-950 text-white overflow-hidden shadow-xl border border-neutral-800/70 max-w-5xl w-full">
                <div className="aspect-video bg-black/80 overflow-hidden">
                  <iframe
                    src={featuredVideo.url}
                    title={featuredVideo.title}
                    className="w-full h-full group-hover:scale-[1.02] transition-transform duration-300"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <div className="p-5 space-y-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium tracking-wide">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                    Video utama keselamatan
                  </span>
                  <h3 className="font-semibold text-base md:text-lg leading-snug">
                    {featuredVideo.title}
                  </h3>
                  <p className="text-xs md:text-sm text-white/80 max-w-xl">
                    {featuredVideo.description}
                  </p>
                </div>
              </article>
            )}

            {/* <div className="space-y-4">
              {otherVideos.map((video) => (
                <article
                  key={video.id}
                  className="group rounded-2xl bg-white border border-rose-100/70 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="flex gap-3 p-3 sm:p-4 items-start">
                    <div className="w-32 md:w-40 aspect-video rounded-xl overflow-hidden bg-neutral-900/5 flex-shrink-0">
                      <iframe
                        src={video.url}
                        title={video.title}
                        className="w-full h-full group-hover:scale-[1.02] transition-transform duration-300"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    </div>
                    <div className="flex-1 space-y-1">
                      <h3 className="font-semibold text-sm md:text-base line-clamp-2 text-foreground">
                        {video.title}
                      </h3>
                      <p className="text-xs md:text-sm text-muted-foreground line-clamp-2">
                        {video.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div> */}
          </div>
        </div>
      </section>

      {/* Labs Grid */}
      <main id="labs" className="container mx-auto max-w-7xl px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
            Pilih Laboratorium
          </h2>
          <p className="text-muted-foreground text-lg">
            Pilih laboratorium untuk memulai praktikum dengan instruksi keselamatan kerja
          </p>
        </div>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {displayedLabs.map((lab: any) => {
            const IconComponent = iconMap[lab.code] || Beaker;
            return (
              <Link key={lab.id} to={`/lab/${lab.id}`}>
                <article className="rounded-2xl bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full group border border-rose-100/70">
                  <div className="p-5 space-y-4 flex flex-col h-full">
                    <div className="flex flex-col items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 to-amber-300 flex items-center justify-center shadow-glow">
                        <IconComponent className="w-7 h-7 text-white" />
                      </div>
                      <div className="space-y-2">
                        <h2 className="text-lg font-semibold text-card-foreground group-hover:bg-gradient-primary group-hover:bg-clip-text group-hover:text-transparent transition-all text-left">
                          {lab.name}
                        </h2>
                        <p className="text-muted-foreground text-sm line-clamp-2 text-left">
                          {lab.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1 text-[11px] text-muted-foreground">
                      <span>Laboratorium</span>
                      <span className="inline-flex items-center gap-1 text-rose-500 group-hover:text-rose-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                        Lihat praktikum
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            );
          })}
        </section>

        {/* Show 'Lihat Semua' button if there are more than 6 labs */}
        {labs.length > 6 && (
          <div className="text-center">
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold"
              asChild
            >
              <Link to="/labs">Lihat Semua Laboratorium</Link>
            </Button>
          </div>
        )}
      </main>

      {/* Random Practicums Section */}
      {randomPracticums.length > 0 && (
        <section className="container mx-auto max-w-7xl px-4 py-16 border-t border-border">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
              Praktikum Terbaru
            </h2>
            <p className="text-muted-foreground text-lg">
              Beberapa praktikum yang tersedia di laboratorium
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {displayedPracticums.map((practicum: any) => (
              <Link key={practicum.id} to={`/practicum/${practicum.id}`}>
                <article className="rounded-2xl bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full group border border-rose-100/70">
                  <div className="p-5 space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-rose-500 to-amber-300 flex items-center justify-center shadow-glow flex-shrink-0">
                        <BookOpen className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <h3 className="font-semibold text-card-foreground group-hover:text-rose-600 transition-colors line-clamp-2">
                          {practicum.title}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {practicum.course?.name || 'Mata Kuliah'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                      <span>{practicum.course?.lab?.name || 'Laboratorium'}</span>
                      <span className="font-medium text-rose-500 group-hover:text-rose-600">Lihat detail praktikum</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          {randomPracticums.length > 6 && (
            <div className="text-center">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold"
                asChild
              >
                <Link to="/practicums">Lihat Semua Praktikum</Link>
              </Button>
            </div>
          )}
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gradient-to-b from-rose-800 via-rose-700 to-rose-600 text-primary-foreground mt-20">
        <div className="container mx-auto max-w-7xl px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img
                  src="/images/logo.png"
                  alt="K3 Lab System"
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <span className="font-bold text-lg">K3 Lab System</span>
              </div>
              <p className="text-primary-foreground/80 text-sm">
                Platform instruksi keselamatan kerja laboratorium untuk mahasiswa universitas.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Laboratorium</h3>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                {labs.map((lab: any) => (
                  <li key={lab.id}>
                    <Link to={`/lab/${lab.id}`} className="hover:text-primary-foreground transition-colors">
                      {lab.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Informasi</h3>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li><a href="#" className="hover:text-primary-foreground transition-colors">Panduan Pengguna</a></li>
                <li><a href="#" className="hover:text-primary-foreground transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-primary-foreground transition-colors">Kontak Kami</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-primary-foreground/20 pt-8 space-y-4">
            <div className="text-center text-sm text-primary-foreground/70">
              <p>&copy; 2025 K3 Lab System. Sistem Instruksi Keselamatan Kerja Laboratorium.</p>
            </div>
            <div className="text-center text-xs text-primary-foreground/60">
              <p>
                Developed with ❤️ by{" "}
                <a
                  href="https://jejak-zaidan.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:text-primary-foreground transition-colors underline"
                >
                  Jejak Creative
                </a>
                {" "}© 2025
              </p>
            </div>
          </div>
        </div>
      </footer>

      <QRScanner
        open={showQRScanner}
        onClose={() => setShowQRScanner(false)}
        onScanSuccess={handleQRScanSuccess}
      />
    </div>
  );
};

export default Labs;
