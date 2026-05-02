import { useState, useEffect } from "react";
import { Link, Head, router } from "@inertiajs/react";
import { Search, Beaker, FlaskConical, Microscope, Shield } from "lucide-react";
import { Navbar } from "@/Components/Navbar";
import { Footer } from "@/Components/Footer";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";

const iconMap: Record<string, any> = {
    Beaker,
    FlaskConical,
    Microscope,
    Shield,
};

interface Props {
    labs: any[];
    filters: { search?: string };
}

export default function LabsIndex({ labs, filters }: Props) {
    const [search, setSearch] = useState(filters.search || "");

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            if (search !== (filters.search || "")) {
                router.get(
                    route("k3.labs.index"),
                    { search },
                    { preserveState: true, replace: true }
                );
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [search]);

    return (
        <div className="min-h-screen bg-background font-sans text-foreground flex flex-col">
            <Head title="Daftar Laboratorium" />
            <Navbar />

            <div className="flex-1 pt-24 pb-16">
                <div className="container mx-auto max-w-7xl px-4">
                    {/* Header */}
                    <div className="max-w-2xl mb-12">
                        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                            Laboratorium
                        </h1>
                        <p className="text-lg text-muted-foreground mb-8">
                            Jelajahi laboratorium dan temukan instruksi keselamatan kerja yang sesuai dengan praktikum Anda.
                        </p>

                        {/* Search Bar */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                                placeholder="Cari nama laboratorium/kode..."
                                className="pl-10 h-11 bg-card border-border/50 focus-visible:ring-primary"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Labs Grid */}
                    {labs.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {labs.map((lab) => {
                                const IconComponent = iconMap[lab.code] || Beaker;
                                return (
                                    <Link key={lab.id} href={route('k3.labs.show', lab.id)} className="block group">
                                        <article className="rounded-2xl bg-card hover:bg-muted/50 transition-all duration-300 h-full border border-border/50 hover:border-border p-6 cursor-pointer">
                                            <div className="flex flex-col h-full gap-5">
                                                <div className="flex items-start justify-between">
                                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                                                        <IconComponent className="w-6 h-6" />
                                                    </div>
                                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
                                                        {lab.count || 0} Praktikum
                                                    </span>
                                                </div>

                                                <div className="space-y-2">
                                                    <h2 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                                                        {lab.name}
                                                    </h2>
                                                    <p className="text-muted-foreground text-sm line-clamp-2">
                                                        {lab.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </article>
                                    </Link>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-muted/20 rounded-2xl border border-dashed border-border">
                            <Beaker className="w-10 h-10 text-muted-foreground mx-auto mb-4 opacity-50" />
                            <h3 className="text-lg font-medium text-foreground">Tidak ada laboratorium ditemukan</h3>
                            <p className="text-muted-foreground">Coba kata kunci pencarian yang lain.</p>
                        </div>
                    )}
                </div>
            </div>

            <Footer />
        </div>
    );
}
