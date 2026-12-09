import { Link, useParams } from "react-router-dom";
import { 
    ChevronLeft, 
    BookOpen, 
    Shield, 
    Beaker, 
    FlaskConical, 
    Microscope, 
    CheckCircle2, 
    Search, 
    Loader2,
    Users,
    MapPin,
    ArrowRight,
    Hash
} from "lucide-react";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Badge } from "@/Components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { labsApi, coursesApi } from "@spa/lib/api";
import { useState, useEffect } from "react";
import { Navbar } from "@/Components/Navbar";
import K3MobileBottomNav from "@/Components/K3MobileBottomNav";
import NotFound from "./NotFound";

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

  if (isLabLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center space-y-4">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground animate-pulse">Memuat data laboratorium...</p>
      </div>
    );
  }

  if (!lab) return <NotFound />;

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar isSPA />

      {/* Increased top padding to prevent Navbar overlap */}
      <div className="flex-1 pt-24 md:pt-32 pb-16">
        <div className="container mx-auto max-w-7xl px-4">
          
          {/* Lab Header — Redesigned with Photo */}
          <div className="relative rounded-[2.5rem] bg-card border border-border/50 overflow-hidden mb-16 group shadow-sm">
            <div className="flex flex-col lg:flex-row">
                {/* Lab Image Section */}
                <div className="lg:w-1/2 h-64 lg:h-auto relative overflow-hidden">
                    {lab.image_url ? (
                        <img 
                            src={lab.image_url} 
                            alt={lab.name} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    ) : (
                        <div className="w-full h-full bg-primary/5 flex items-center justify-center">
                            <IconComponent className="w-20 h-20 text-primary/10" />
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:hidden"></div>
                </div>

                {/* Lab Info Section */}
                <div className="lg:w-1/2 p-8 md:p-12 space-y-8 relative">
                    <div className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                            <Badge className="bg-primary/10 text-primary border-0 px-3 py-1 text-[10px] font-black uppercase tracking-widest">
                                {lab.code || 'LAB'}
                            </Badge>
                            <Badge className="bg-secondary text-foreground border-0 px-3 py-1 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5">
                                <Users className="w-3 h-3" />
                                Kapasitas: {lab.capacity || 0} Mahasiswa
                            </Badge>
                        </div>
                        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-foreground leading-tight">
                            {lab.name}
                        </h1>
                        <p className="text-muted-foreground leading-relaxed">
                            {lab.description || ""}
                        </p>
                    </div>

                    <div className="pt-6 border-t border-border/50 flex flex-wrap gap-6 items-center">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                <BookOpen className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-primary uppercase tracking-widest leading-none mb-1">Modul</p>
                                <p className="text-sm font-bold">{practicums.length} Praktikum Aktif</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </div>

          {/* Search Bar section */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
            <div className="space-y-1">
                <h2 className="text-2xl font-black tracking-tight text-foreground">Modul Praktikum</h2>
                <p className="text-sm text-muted-foreground font-medium">Pilih modul yang akan Anda laksanakan hari ini</p>
            </div>
            <div className="relative w-full md:w-96 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input
                placeholder="Cari judul praktikum atau mata kuliah..."
                className="pl-12 h-14 rounded-2xl bg-card border-border/50 focus:border-primary/50 shadow-sm transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Practicums List */}
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground font-bold animate-pulse">Memuat daftar praktikum...</p>
            </div>
          ) : filteredPracticums.length === 0 ? (
            <div className="text-center py-20 bg-muted/5 rounded-[2.5rem] border border-dashed border-border/50">
              <FlaskConical className="w-16 h-16 text-muted-foreground mx-auto mb-6 opacity-20" />
              <h3 className="text-xl font-bold text-foreground">Tidak ada praktikum ditemukan</h3>
              <p className="text-muted-foreground max-w-sm mx-auto mt-2">
                {search
                  ? "Tidak ada modul praktikum yang sesuai dengan pencarian '" + search + "'."
                  : "Silakan hubungi administrator laboratorium untuk menambahkan praktikum pada lab ini."
                }
              </p>
              {search && (
                  <Button 
                    variant="ghost" 
                    className="mt-6 text-primary font-bold"
                    onClick={() => setSearch("")}
                  >
                      Hapus Pencarian
                  </Button>
              )}
            </div>
          ) : (
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPracticums.map((practicum: any) => (
                <Link key={practicum.id} to={`/practicum/${practicum.id}`} className="group">
                  <article className="flex flex-col rounded-3xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 p-8 h-full hover:shadow-2xl hover:shadow-primary/10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700"></div>
                    
                    <div className="flex items-start justify-between mb-8 relative z-10">
                      <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                        <FlaskConical className="w-7 h-7" />
                      </div>
                      <Badge className="bg-secondary/80 backdrop-blur-sm text-foreground border-0 font-bold text-[9px] uppercase tracking-widest px-3 py-1">
                        {practicum.courseName || "Mata Kuliah"}
                      </Badge>
                    </div>
                    
                    <div className="space-y-4 flex-1 relative z-10">
                        <h3 className="font-black text-xl md:text-2xl text-foreground group-hover:text-primary transition-colors leading-tight line-clamp-3">
                        {practicum.title}
                        </h3>
                        <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                            Mulai praktikum dan ikuti seluruh instruksi keselamatan kerja yang berlaku.
                        </p>
                    </div>
                    
                    <div className="pt-8 mt-auto flex items-center justify-between relative z-10">
                        <div className="text-[10px] font-black text-primary uppercase tracking-[0.2em] flex items-center gap-2">
                            Mulai Praktikum <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </div>
                        <div className="w-8 h-8 rounded-full border border-primary/20 flex items-center justify-center">
                            <CheckCircle2 className="w-4 h-4 text-primary opacity-20 group-hover:opacity-100 transition-opacity" />
                        </div>
                    </div>
                  </article>
                </Link>
              ))}
            </section>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-zinc-200 pb-24 lg:pb-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-red-600 flex items-center justify-center">
                    <Shield className="h-5 w-5 text-white" aria-hidden="true" />
                </div>
                <span className="font-heading font-bold text-lg text-zinc-900">K3 Lab Listrik Polban</span>
            </div>
            <div className="text-center md:text-right space-y-1">
                <p className="text-sm font-medium text-zinc-600">
                    &copy; 2026 Politeknik Negeri Bandung.
                </p>
                <p className="text-xs text-zinc-500">
                    Jurusan Teknik Elektro · Laboratorium K3
                </p>
            </div>
          </div>
        </div>
      </footer>

      <K3MobileBottomNav />
    </div>
  );
};

export default Modules;
