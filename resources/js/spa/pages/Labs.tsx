import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Beaker, FlaskConical, Microscope, Shield, BookOpen, CheckCircle2, QrCode } from "lucide-react";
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
    description: "Instruksi K3 yang komprehensif",
  },
  {
    icon: BookOpen,
    title: "Modul Terstruktur",
    description: "Panduan praktikum step-by-step",
  },
  {
    icon: CheckCircle2,
    title: "Checklist Lengkap",
    description: "Pastikan semua peralatan siap",
  },
];

const Labs = () => {
  const [showQRScanner, setShowQRScanner] = useState(false);
  const navigate = useNavigate();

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

  // Show only first 6 items
  const displayedLabs = labs.slice(0, 6);
  const displayedPracticums = randomPracticums.slice(0, 6);

  const handleQRScanSuccess = (decodedText: string) => {
    console.log("QR Code scanned:", decodedText);
    // Extract practicum ID from QR code URL
    const match = decodedText.match(/\/practicum\/(\d+)/);
    if (match) {
      const practicumId = match[1];
      navigate(`/practicum/${practicumId}`);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border shadow-sm">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-hero flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg bg-gradient-hero bg-clip-text text-transparent">
                K3 Lab System
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-95"></div>
        
        <div className="relative container mx-auto max-w-7xl px-4 py-24 md:py-32">
          <div className="text-center text-primary-foreground space-y-6 max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Sistem Instruksi K3<br />Laboratorium
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90">
              Platform digital untuk panduan keselamatan kerja di laboratorium universitas
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => setShowQRScanner(true)}
                className="bg-white text-primary hover:bg-white/90 shadow-glow font-semibold"
              >
                <QrCode className="mr-2 w-5 h-5" />
                Pindai QR Code
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-white bg-white/10 text-white hover:bg-white hover:text-primary font-semibold transition-all"
                asChild
              >
                <a href="#labs">Lihat Laboratorium</a>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Features */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col items-center text-center space-y-4 p-6 rounded-xl bg-gradient-card hover:shadow-card transition-all duration-300">
                <div className="w-14 h-14 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow">
                  <feature.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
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
                <article className="bg-gradient-card rounded-xl shadow-card p-8 hover:shadow-card-hover transition-all duration-300 h-full group border border-border/50">
                  <div className="flex flex-col items-center text-center space-y-5">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-secondary flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-glow">
                      <IconComponent className="w-10 h-10 text-secondary-foreground" />
                    </div>
                    <h2 className="text-xl font-bold text-card-foreground group-hover:bg-gradient-primary group-hover:bg-clip-text group-hover:text-transparent transition-all">
                      {lab.name}
                    </h2>
                    <p className="text-muted-foreground">{lab.description}</p>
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
                <article className="bg-gradient-card rounded-xl shadow-card p-6 hover:shadow-card-hover transition-all duration-300 h-full group border border-border/50">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center shadow-glow">
                        <BookOpen className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-card-foreground group-hover:text-primary transition-colors">
                          {practicum.title}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {practicum.course?.name || 'Mata Kuliah'}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {practicum.course?.lab?.name || 'Laboratorium'}
                    </p>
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
      <footer className="bg-gradient-hero text-primary-foreground mt-20">
        <div className="container mx-auto max-w-7xl px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                  <Shield className="w-6 h-6" />
                </div>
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
