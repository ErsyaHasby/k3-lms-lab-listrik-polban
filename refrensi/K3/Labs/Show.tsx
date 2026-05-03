import { useState, useEffect } from "react";
import { Link, Head, router } from "@inertiajs/react";
import { Search, Beaker, FlaskConical, Microscope, Shield, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/Components/Navbar";
import { Footer } from "@/Components/Footer";
import { Input } from "@/Components/ui/input";

const iconMap: Record<string, any> = {
    Beaker,
    FlaskConical,
    Microscope,
    Shield,
};

interface Props {
    lab: any;
    practicums: any[];
    filters: { search?: string };
}

export default function LabShow({ lab, practicums, filters }: Props) {
    const [search, setSearch] = useState(filters.search || "");

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            if (search !== (filters.search || "")) {
                router.get(
                    route("k3.labs.show", lab.id),
                    { search },
                    { preserveState: true, replace: true }
                );
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [search]);

    const IconComponent = iconMap[lab.code] || Beaker;

    return (
        <div className="min-h-screen bg-background font-sans text-foreground flex flex-col">
            <Head title={lab.name} />
            <Navbar />

            <div className="flex-1 pt-24 pb-16">
                <div className="container mx-auto max-w-7xl px-4">
                    {/* Lab Header */}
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
                                    {lab.name}
                                </h1>
                            </div>
                            <p className="text-lg text-muted-foreground max-w-3xl">
                                {lab.description}
                            </p>
                        </div>
                    </div>

                    {/* Search Bar */}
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

                    {/* Practicums List */}
                    {practicums.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {practicums.map((practicum) => (
                                <Link key={practicum.id} href={route('k3.practicum.show', practicum.id)}>
                                    <article className="group rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 p-5 h-full hover:shadow-lg hover:shadow-primary/5">
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                                <FlaskConical className="w-5 h-5" />
                                            </div>
                                            <span className="text-xs font-medium text-muted-foreground bg-secondary px-2 py-1 rounded-md">
                                                {practicum.course?.name}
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
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-muted/20 rounded-2xl border border-dashed border-border">
                            <FlaskConical className="w-10 h-10 text-muted-foreground mx-auto mb-4 opacity-50" />
                            <h3 className="text-lg font-medium text-foreground">Tidak ada praktikum ditemukan</h3>
                            <p className="text-muted-foreground">Tidak ada modul praktikum yang sesuai dengan pencarian Anda di lab ini.</p>
                        </div>
                    )}
                </div>
            </div>

            <Footer />
        </div>
    );
}
