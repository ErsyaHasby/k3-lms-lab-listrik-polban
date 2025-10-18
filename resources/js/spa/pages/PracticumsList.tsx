import { Link } from "react-router-dom";
import { Shield, BookOpen, ArrowLeft } from "lucide-react";
import { Button } from "@spa/components/ui/button";
import { practicumsApi } from "@spa/lib/api";
import { useQuery } from "@tanstack/react-query";

const PracticumsList = () => {
  const { data: practicumsData, isLoading } = useQuery({
    queryKey: ['practicums'],
    queryFn: practicumsApi.getAll,
  });

  const practicums = practicumsData?.data || [];

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border shadow-sm">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between h-16">
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="gap-2"
            >
              <Link to="/">
                <ArrowLeft className="w-4 h-4" />
                Kembali
              </Link>
            </Button>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-hero flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg bg-gradient-hero bg-clip-text text-transparent">
                K3 Lab System
              </span>
            </div>
            <div className="w-20"></div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <header className="bg-gradient-hero text-primary-foreground py-16">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">
              Semua Praktikum
            </h1>
            <p className="text-lg text-primary-foreground/90">
              Daftar lengkap praktikum yang tersedia di laboratorium
            </p>
          </div>
        </div>
      </header>

      {/* Practicums Grid */}
      <main className="container mx-auto max-w-7xl px-4 py-16">
        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Memuat data praktikum...</p>
          </div>
        ) : practicums.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Belum ada praktikum tersedia</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {practicums.map((practicum: any) => (
              <Link key={practicum.id} to={`/practicum/${practicum.id}`}>
                <article className="bg-gradient-card rounded-xl shadow-card p-6 hover:shadow-card-hover transition-all duration-300 h-full group border border-border/50">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center shadow-glow flex-shrink-0">
                        <BookOpen className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-card-foreground group-hover:text-primary transition-colors line-clamp-2">
                          {practicum.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-1">
                          {practicum.course?.name || 'Mata Kuliah'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Shield className="w-4 h-4" />
                      <span className="line-clamp-1">
                        {practicum.course?.lab?.name || 'Laboratorium'}
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-hero text-primary-foreground mt-20">
        <div className="container mx-auto max-w-7xl px-4 py-8">
          <div className="text-center space-y-3">
            <p className="text-sm text-primary-foreground/70">
              &copy; 2025 K3 Lab System. Sistem Instruksi Keselamatan Kerja Laboratorium.
            </p>
            <p className="text-xs text-primary-foreground/60">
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
      </footer>
    </div>
  );
};

export default PracticumsList;
