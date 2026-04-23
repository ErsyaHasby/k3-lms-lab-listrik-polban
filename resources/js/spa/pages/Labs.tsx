import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Beaker, FlaskConical, Microscope, Shield, BookOpen, CheckCircle2, QrCode, FileText, Download } from "lucide-react";
import { Button } from "@spa/components/ui/button";
import QRScanner from "@spa/components/QRScanner";
import DarkVeil from "@spa/components/backgrounds/DarkVeil";
import ExportLogbookModal from "@spa/components/ExportLogbookModal";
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
  const [showExportModal, setShowExportModal] = useState(false);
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
    <div className="min-h-screen bg-background scroll-smooth font-sans text-foreground">
      {/* Navbar */}
      <nav
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${isScrolled
          ? "bg-background/95 backdrop-blur-xl border-b border-border shadow-sm"
          : "bg-transparent border-transparent"
          }`}
      >
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-3">
              <img
                src="/images/LOGO_JTE.png"
                alt="Logo JTE"
                className="w-auto h-10 md:h-20 object-contain"
              />
              <span
                className={`font-semibold text-base md:text-lg tracking-tight transition-colors ${isScrolled ? "text-foreground" : "text-foreground"
                  }`}
              >
                Department Of Electrical Engineering
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-8 text-xs md:text-sm font-medium">
              <button
                type="button"
                onClick={() => scrollToId("hero")}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Beranda
              </button>
              <button
                type="button"
                onClick={() => scrollToId("how-it-works")}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Cara Kerja
              </button>
              <button
                type="button"
                onClick={() => scrollToId("labs")}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Laboratorium
              </button>
              <button
                type="button"
                onClick={() => scrollToId("videos")}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Video Safety
              </button>
            </div>

            <div className="flex items-center gap-5">
              <img
                src="/images/MASTER-LOGO-POLBAN.png"
                alt="Logo Polban"
                className="w-10 h-10 object-contain hidden sm:block"
              />
              <Button
                size="sm"
                className="hidden sm:flex bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20"
                onClick={() => setShowExportModal(true)}
              >
                <Download className="mr-2 w-4 h-4" />
                Ekspor Logbook
              </Button>
            </div>
          </div>
        </div>
      </nav>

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
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary border border-primary/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Sistem K3 Terintegrasi
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
                Keselamatan Anda <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/70">
                  Prioritas Utama Kami
                </span>
              </h1>

              {/* Description */}
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                Platform digital untuk memastikan setiap prosedur praktikum di laboratorium dilakukan dengan aman, terstandarisasi, dan tercatat.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  onClick={() => setShowQRScanner(true)}
                  className="bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20"
                >
                  <QrCode className="mr-2 w-5 h-5" />
                  Pindai QR Code
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-input bg-background hover:bg-accent hover:text-accent-foreground"
                  onClick={() => scrollToId("labs")}
                >
                  Jelajahi Lab
                </Button>
              </div>

              {/* Download Dokumen K3 */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="/images/SOP_Praktikum_Lab_Instalasi.pdf"
                  download="SOP_Praktikum_Lab_Instalasi.pdf"
                  className="inline-flex"
                >
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-input text-muted-foreground hover:text-foreground"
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
                    className="border-input text-muted-foreground hover:text-foreground"
                  >
                    <Download className="mr-2 w-4 h-4" />
                    Download Work Permit
                  </Button>
                </a>
              </div>
            </div>

            {/* Right Side — Floating Card (K3/Index.tsx style) */}
            <div className="relative mt-8 md:mt-0 lg:pl-10">
              <div className="relative w-full max-w-md ml-auto">
                <div className="rounded-3xl bg-card border border-border/50 backdrop-blur-sm p-8 shadow-xl relative z-10">
                  <p className="text-xs font-bold tracking-widest text-primary uppercase mb-4">
                    Alur Praktikum
                  </p>
                  <h3 className="text-xl font-semibold text-foreground mb-6">
                    Mulai dengan 3 Langkah Aman
                  </h3>

                  <ul className="space-y-6">
                    {[
                      "Pindai QR di meja praktikum",
                      "Baca & pahami instruksi K3",
                      "Isi Logbook & mulai praktek"
                    ].map((step, idx) => (
                      <li key={idx} className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                          {idx + 1}
                        </div>
                        <span className="text-muted-foreground pt-1">{step}</span>
                      </li>
                    ))}
                  </ul>

                  {nextPracticum && (
                    <div className="mt-8 pt-6 border-t border-border">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                          <Shield className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-foreground">Siap Praktikum?</p>
                          <p className="text-xs text-muted-foreground line-clamp-1">{nextPracticum.title}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Decorative blob behind card */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl -z-10"></div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl -z-10"></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features — K3/Index.tsx style */}
      <section className="py-16 bg-background">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl bg-card hover:bg-muted/50 transition-colors border border-border/50"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <feature.icon className="w-6 h-6" />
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
                {howItWorksSteps.map((step) => (
                  <div
                    key={step.step}
                    className="flex gap-4 p-4 rounded-2xl border border-border/50 hover:border-border hover:bg-muted/50 transition-all duration-300"
                  >
                    <div className="flex flex-col items-center">
                      <span className="text-xs font-semibold text-primary">Langkah</span>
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

            <div className="max-w-4xl mx-auto">
              <article className="rounded-2xl overflow-hidden bg-card border border-border shadow-sm">
                <div className="aspect-video bg-black">
                  <iframe
                    src={featuredVideo.url}
                    title={featuredVideo.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{featuredVideo.title}</h3>
                  <p className="text-muted-foreground">{featuredVideo.description}</p>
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
            Pilih laboratorium untuk memulai praktikum dengan instruksi keselamatan kerja
          </p>
        </div>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {displayedLabs.map((lab: any) => {
            const IconComponent = iconMap[lab.code] || Beaker;
            return (
              <Link key={lab.id} to={`/lab/${lab.id}`} className="block group">
                <article className="rounded-2xl bg-card hover:bg-muted/50 transition-all duration-300 h-full border border-border/50 hover:border-border p-6 cursor-pointer">
                  <div className="flex flex-col h-full gap-5">
                    <div className="flex items-start justify-between">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
                        Laboratorium
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h2 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                        {lab.name}
                      </h2>
                      <p className="text-muted-foreground text-sm line-clamp-2">
                        {lab.description}
                      </p>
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

      <QRScanner
        open={showQRScanner}
        onClose={() => setShowQRScanner(false)}
        onScanSuccess={handleQRScanSuccess}
      />

      <ExportLogbookModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
      />
    </div>
  );
};

export default Labs;
