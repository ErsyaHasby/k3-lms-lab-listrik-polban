import { Link, useParams } from "react-router-dom";
import { ChevronLeft, BookOpen } from "lucide-react";
import { Button } from "@spa/components/ui/button";

const modulesByLab: Record<string, { title: string; course: string; id: string }[]> = {
  "kimia-dasar": [
    { id: "titrasi", title: "Modul 1: Titrasi Asam-Basa", course: "Kimia Dasar I" },
    { id: "spektrofotometri", title: "Modul 2: Spektrofotometri UV-Vis", course: "Kimia Dasar I" },
    { id: "kromatografi", title: "Modul 3: Kromatografi Lapis Tipis", course: "Kimia Dasar II" },
  ],
  biologi: [
    { id: "mikroskop", title: "Modul 1: Teknik Mikroskopi", course: "Biologi Umum" },
    { id: "kultur", title: "Modul 2: Kultur Bakteri", course: "Mikrobiologi" },
  ],
  fisika: [
    { id: "mekanika", title: "Modul 1: Hukum Newton", course: "Fisika Dasar I" },
    { id: "termodinamika", title: "Modul 2: Kalor dan Suhu", course: "Fisika Dasar II" },
  ],
};

const labNames: Record<string, string> = {
  "kimia-dasar": "Laboratorium Kimia Dasar",
  biologi: "Laboratorium Biologi",
  fisika: "Laboratorium Fisika Terapan",
};

const Modules = () => {
  const { labId } = useParams<{ labId: string }>();
  const modules = labId ? modulesByLab[labId] || [] : [];
  const labName = labId ? labNames[labId] || "Laboratorium" : "Laboratorium";

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-gradient-primary text-primary-foreground py-8 px-4">
        <div className="container mx-auto max-w-6xl">
          <Link to="/">
            <Button variant="ghost" className="mb-4 text-primary-foreground hover:bg-white/10">
              <ChevronLeft className="w-4 h-4 mr-2" />
              Kembali
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">Praktikum di {labName}</h1>
        </div>
      </header>

      <main className="container mx-auto max-w-6xl px-4 py-8">
        <p className="text-center text-muted-foreground mb-8 text-lg">
          Pilih modul praktikum untuk memulai instruksi K3
        </p>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module) => (
            <Link 
              key={module.id}
              to={`/lab/${labId}/module/${module.id}/practicum`}
            >
              <article className="bg-card rounded-lg shadow-card p-6 hover:shadow-card-hover transition-all duration-300 h-full group flex flex-col">
                <div className="flex flex-col items-center text-center space-y-4 flex-1">
                  <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <BookOpen className="w-8 h-8" />
                  </div>
                  <h2 className="text-xl font-semibold text-card-foreground">
                    {module.title}
                  </h2>
                  <p className="text-sm text-muted-foreground">{module.course}</p>
                </div>
                <div className="pt-4 flex justify-center">
                  <Button variant="outline" size="sm">
                    Mulai Praktikum
                  </Button>
                </div>
              </article>
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
};

export default Modules;
