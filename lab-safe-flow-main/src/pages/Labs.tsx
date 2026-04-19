import { useState } from "react";
import { Link } from "react-router-dom";
import { Beaker, FlaskConical, Microscope, Shield, BookOpen, CheckCircle2, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import QRScanner from "@/components/QRScanner";
import heroPattern from "@/assets/hero-scientific-pattern.jpg";

const labs = [
  {
    id: "kimia-dasar",
    name: "Laboratorium Kimia Dasar",
    description: "Praktikum dasar untuk fakultas teknik industri.",
    icon: Beaker,
  },
  {
    id: "biologi",
    name: "Laboratorium Biologi",
    description: "Praktikum mikrobiologi dan analisis hayati.",
    icon: Microscope,
  },
  {
    id: "fisika",
    name: "Laboratorium Fisika Terapan",
    description: "Eksperimen mekanika dan termodinamika.",
    icon: FlaskConical,
  },
];

const features = [
  {
    icon: Shield,
    title: "Keselamatan Terjamin",
    description: "Fitur untuk panduan Keselamatan dan Kesehatan Kerja (K3) yang terintegrasi dalam setiap kegiatan praktikum. Pengguna akan mendapatkan informasi mengenai potensi bahaya, pengendalian risiko serta edukasi K3 interaktif",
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

  const handleQRScanSuccess = (decodedText: string) => {
    console.log("QR Code scanned:", decodedText);
    // You can add navigation logic here based on QR code content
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
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${heroPattern})` }}
        ></div>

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
                className="bg-white text-primary hover:bg-white/90 shadow-glow"
              >
                <QrCode className="mr-2 w-5 h-5" />
                Pindai QR Code
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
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

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {labs.map((lab) => (
            <Link key={lab.id} to={`/lab/${lab.id}`}>
              <article className="bg-gradient-card rounded-xl shadow-card p-8 hover:shadow-card-hover transition-all duration-300 h-full group border border-border/50">
                <div className="flex flex-col items-center text-center space-y-5">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-secondary flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-glow">
                    <lab.icon className="w-10 h-10 text-secondary-foreground" />
                  </div>
                  <h2 className="text-xl font-bold text-card-foreground group-hover:bg-gradient-primary group-hover:bg-clip-text group-hover:text-transparent transition-all">
                    {lab.name}
                  </h2>
                  <p className="text-muted-foreground">{lab.description}</p>
                </div>
              </article>
            </Link>
          ))}
        </section>
      </main>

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
                <li><Link to="/lab/kimia-dasar" className="hover:text-primary-foreground transition-colors">Kimia Dasar</Link></li>
                <li><Link to="/lab/biologi" className="hover:text-primary-foreground transition-colors">Biologi</Link></li>
                <li><Link to="/lab/fisika" className="hover:text-primary-foreground transition-colors">Fisika Terapan</Link></li>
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

          <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/70">
            <p>&copy; 2025 K3 Lab System. Sistem Instruksi Keselamatan Kerja Laboratorium.</p>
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
