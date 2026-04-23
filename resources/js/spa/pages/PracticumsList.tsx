import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Shield, BookOpen, ArrowLeft, Search, FlaskConical, CheckCircle2 } from "lucide-react";
import { Button } from "@spa/components/ui/button";
import { Input } from "@spa/components/ui/input";
import { practicumsApi } from "@spa/lib/api";
import { useQuery } from "@tanstack/react-query";

const PracticumsList = () => {
  const [search, setSearch] = useState("");

  const { data: practicumsData, isLoading } = useQuery({
    queryKey: ['practicums'],
    queryFn: practicumsApi.getAll,
  });

  const allPracticums = practicumsData?.data || [];

  // Client-side search filter
  const practicums = search
    ? allPracticums.filter((p: any) =>
        p.title?.toLowerCase().includes(search.toLowerCase()) ||
        p.course?.name?.toLowerCase().includes(search.toLowerCase()) ||
        p.course?.lab?.name?.toLowerCase().includes(search.toLowerCase())
      )
    : allPracticums;

  return (
    <div className="min-h-screen bg-background font-sans text-foreground flex flex-col">
      {/* Navbar — K3/Practicums/Index.tsx style (clean, neutral) */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-xl border-b border-border shadow-sm">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between h-16">
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="gap-2 text-muted-foreground hover:text-foreground"
            >
              <Link to="/">
                <ArrowLeft className="w-4 h-4" />
                Kembali
              </Link>
            </Button>
            <Link to="/" className="flex items-center space-x-3 group">
              <img
                src="/images/LOGO_JTE.png"
                alt="Logo JTE"
                className="w-auto h-10 md:h-12 object-contain group-hover:scale-105 transition-transform"
              />
              <span className="font-semibold text-sm md:text-base text-foreground tracking-tight group-hover:text-primary transition-colors">
                Department Of Electrical Engineering
              </span>
            </Link>

            <div className="flex items-center gap-3">
              <img
                src="/images/MASTER-LOGO-POLBAN.png"
                alt="Logo Polban"
                className="w-8 h-8 md:w-10 md:h-10 object-contain"
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Content — K3/Practicums/Index.tsx style */}
      <div className="flex-1 pt-24 pb-16">
        <div className="container mx-auto max-w-7xl px-4">
          {/* Header */}
          <div className="max-w-2xl mb-12">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Modul Praktikum
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Temukan semua modul praktikum yang tersedia lengkap dengan instruksi keselamatan K3.
            </p>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Cari judul praktikum, mata kuliah, atau lab..."
                className="pl-10 h-11 bg-card border-border/50 focus-visible:ring-primary"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Practicums Grid — K3/Practicums/Index.tsx style */}
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Memuat data praktikum...</p>
            </div>
          ) : practicums.length === 0 ? (
            <div className="text-center py-20 bg-muted/20 rounded-2xl border border-dashed border-border">
              <BookOpen className="w-10 h-10 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium text-foreground">Tidak ada praktikum ditemukan</h3>
              <p className="text-muted-foreground">Coba kata kunci pencarian yang lain.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {practicums.map((practicum: any) => (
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
          )}
        </div>
      </div>

      {/* Footer — clean neutral */}
      <footer className="bg-card border-t border-border mt-20">
        <div className="container mx-auto max-w-7xl px-4 py-8">
          <div className="text-center space-y-3">
            <p className="text-sm text-muted-foreground">
              &copy; 2025 K3 Lab System. Sistem Instruksi Keselamatan Kerja Laboratorium.
            </p>
            <p className="text-xs text-muted-foreground/70">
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
      </footer>
    </div>
  );
};

export default PracticumsList;
