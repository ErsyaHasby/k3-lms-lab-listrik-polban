import { Link, useParams } from "react-router-dom";
import { ChevronLeft, BookOpen, Shield, Beaker, FlaskConical, Microscope, CheckCircle2, Search } from "lucide-react";
import { Button } from "@spa/components/ui/button";
import { Input } from "@spa/components/ui/input";
import { useQuery } from "@tanstack/react-query";
import { labsApi, coursesApi } from "@spa/lib/api";
import { useState, useEffect } from "react";

const iconMap: Record<string, any> = {
  Beaker,
  FlaskConical,
  Microscope,
  Shield,
};

const Modules = () => {
  const { labId } = useParams<{ labId: string }>();
  const [search, setSearch] = useState("");

  const { data: labData, isLoading: isLabLoading } = useQuery({
    queryKey: ["lab", labId],
    queryFn: () => labsApi.getById(labId!),
    enabled: !!labId,
  });

  const { data: coursesData, isLoading: isCoursesLoading } = useQuery({
    queryKey: ["courses", "lab", labId],
    queryFn: () => coursesApi.getByLabId(labId!),
    enabled: !!labId,
  });

  const lab = labData?.data;
  const courses = coursesData?.data || [];

  const practicums = courses.flatMap((course: any) =>
    (course.practicums || []).map((practicum: any) => ({
      ...practicum,
      courseName: course.name,
    }))
  );

  // Filter practicums based on search
  const filteredPracticums = search
    ? practicums.filter((p: any) =>
        p.title?.toLowerCase().includes(search.toLowerCase()) ||
        p.courseName?.toLowerCase().includes(search.toLowerCase())
      )
    : practicums;

  const isLoading = isLabLoading || isCoursesLoading;
  const IconComponent = iconMap[lab?.code] || Beaker;

  return (
    <div className="min-h-screen bg-background font-sans text-foreground flex flex-col">
      {/* Navbar — minimal back + branding */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-xl border-b border-border shadow-sm">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/">
              <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-foreground">
                <ChevronLeft className="w-4 h-4" />
                Kembali
              </Button>
            </Link>
            <Link to="/" className="flex items-center space-x-3 group">
              <img
                src="/images/LOGO_JTE.png"
                alt="Logo JTE"
                className="w-auto h-10 md:h-12 object-contain group-hover:scale-105 transition-transform"
              />
              <span className="hidden sm:inline font-bold text-sm md:text-base text-foreground tracking-tight group-hover:text-primary transition-colors">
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

      <div className="flex-1 pt-8 pb-16">
        <div className="container mx-auto max-w-7xl px-4">
          {/* Lab Header — K3/Labs/Show.tsx style */}
          <div className="rounded-3xl bg-card border border-border/50 p-8 md:p-12 mb-12 flex flex-col md:flex-row gap-8 items-start md:items-center">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
              <IconComponent className="w-10 h-10 md:w-12 md:h-12" />
            </div>
            <div className="flex-1 space-y-4">
              <div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground mb-3">
                  {practicums.length} Modul Praktikum
                </span>
                <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
                  {lab?.name || "Laboratorium"}
                </h1>
              </div>
              <p className="text-lg text-muted-foreground max-w-3xl">
                {lab?.description || lab?.location || ""}
              </p>
            </div>
          </div>

          {/* Search Bar — K3/Labs/Show.tsx style */}
          <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
            <h2 className="text-2xl font-bold tracking-tight">Daftar Praktikum</h2>
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Cari dalam lab ini..."
                className="pl-10 h-10 bg-card border-border/50"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Practicums List — K3/Labs/Show.tsx style */}
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Memuat daftar praktikum...</p>
            </div>
          ) : filteredPracticums.length === 0 ? (
            <div className="text-center py-20 bg-muted/20 rounded-2xl border border-dashed border-border">
              <FlaskConical className="w-10 h-10 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium text-foreground">Tidak ada praktikum ditemukan</h3>
              <p className="text-muted-foreground">
                {search
                  ? "Tidak ada modul praktikum yang sesuai dengan pencarian Anda di lab ini."
                  : "Silakan hubungi administrator laboratorium untuk menambahkan praktikum pada lab ini."
                }
              </p>
            </div>
          ) : (
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPracticums.map((practicum: any) => (
                <Link key={practicum.id} to={`/practicum/${practicum.id}`}>
                  <article className="group rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 p-5 h-full hover:shadow-lg hover:shadow-primary/5">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <FlaskConical className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-medium text-muted-foreground bg-secondary px-2 py-1 rounded-md">
                        {practicum.courseName || "Mata Kuliah"}
                      </span>
                    </div>
                    <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {practicum.title}
                    </h3>
                    <div className="text-xs font-medium text-primary flex items-center gap-1 group-hover:translate-x-1 transition-transform mt-auto">
                      Mulai Praktikum <CheckCircle2 className="w-3 h-3" />
                    </div>
                  </article>
                </Link>
              ))}
            </section>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-card border-t border-border">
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

export default Modules;
