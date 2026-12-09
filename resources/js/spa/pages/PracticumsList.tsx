import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BookOpen, Search, FlaskConical, CheckCircle2 } from "lucide-react";
import { Input } from "@/Components/ui/input";
import { practicumsApi } from "@spa/lib/api";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/Components/Navbar";
import K3MobileBottomNav from "@/Components/K3MobileBottomNav";
import { authApi } from "@spa/lib/api";

const PracticumsList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  // Fetch current user
  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: authApi.getUser,
    retry: false,
  });

  // Inject user to window for the shared Navbar component fallback
  useEffect(() => {
    if (user) window.auth = { user };
  }, [user]);

  // Fetch practicums
  const { data: practicumsData, isLoading } = useQuery({
    queryKey: ['practicums'],
    queryFn: practicumsApi.getAll,
  });

  const practicums = practicumsData?.data || [];

  const filteredPracticums = practicums.filter((practicum: any) =>
    practicum.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    practicum.course?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar isSPA />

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
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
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
      <footer className="bg-white border-t border-zinc-200 mt-16 pb-24 lg:pb-8">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-8">
          <div className="text-center space-y-2">
            <p className="text-sm text-zinc-600">
              &copy; 2026 K3 Lab System - Jurusan Teknik Elektro Polban.
            </p>
            <p className="text-xs text-zinc-500">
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

      <K3MobileBottomNav user={user} />
    </div>
  );
};

export default PracticumsList;
