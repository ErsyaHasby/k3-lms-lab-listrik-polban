import { Link, useParams } from "react-router-dom";
import { ChevronLeft, BookOpen, Shield } from "lucide-react";
import { Button } from "@spa/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { labsApi, coursesApi } from "@spa/lib/api";

const Modules = () => {
  const { labId } = useParams<{ labId: string }>();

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

  const isLoading = isLabLoading || isCoursesLoading;

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-gradient-hero text-primary-foreground py-8 px-4">
        <div className="container mx-auto max-w-7xl flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <Link to="/">
              <Button variant="ghost" className="text-primary-foreground hover:bg-white/10">
                <ChevronLeft className="w-4 h-4 mr-2" />
                Kembali
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center">
                <Shield className="w-5 h-5" />
              </div>
              <span className="font-semibold text-sm md:text-base">K3 Lab System</span>
            </div>
          </div>

          <div className="space-y-2 md:space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/80">Laboratorium</p>
            <h1 className="text-3xl md:text-4xl font-bold">
              {lab?.name || "Laboratorium"}
            </h1>
            {lab?.location && (
              <p className="text-sm md:text-base text-primary-foreground/80">
                Lokasi: {lab.location}
              </p>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-7xl px-4 py-10 md:py-14">
        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Memuat daftar praktikum...</p>
          </div>
        ) : practicums.length === 0 ? (
          <div className="text-center py-16 space-y-3">
            <p className="text-lg font-semibold text-foreground">Belum ada praktikum di laboratorium ini</p>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              Silakan hubungi administrator laboratorium untuk menambahkan praktikum pada lab ini.
            </p>
          </div>
        ) : (
          <>
            <div className="text-center mb-10 space-y-2">
              <h2 className="text-2xl md:text-3xl font-bold">Pilih Praktikum</h2>
              <p className="text-muted-foreground text-sm md:text-base">
                Pilih praktikum yang akan Anda jalani di laboratorium ini.
              </p>
            </div>

            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {practicums.map((practicum: any) => (
                <Link key={practicum.id} to={`/practicum/${practicum.id}`}>
                  <article className="bg-gradient-card rounded-xl shadow-card p-6 hover:shadow-card-hover transition-all duration-300 h-full group border border-border/60 flex flex-col">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow flex-shrink-0 group-hover:scale-105 transition-transform">
                        <BookOpen className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-semibold text-base md:text-lg text-card-foreground group-hover:text-primary transition-colors line-clamp-2">
                          {practicum.title}
                        </h3>
                        <p className="text-xs text-muted-foreground line-clamp-1">
                          {practicum.courseName || "Mata Kuliah"}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex justify-between items-center text-xs text-muted-foreground">
                      <span>Tekan untuk mulai instruksi K3</span>
                    </div>
                  </article>
                </Link>
              ))}
            </section>
          </>
        )}
      </main>
    </div>
  );
};

export default Modules;
