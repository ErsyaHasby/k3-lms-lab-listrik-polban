import { useState, useEffect } from "react";
import { Link, Head, router } from "@inertiajs/react";
import { Search, BookOpen, CheckCircle2, FlaskConical } from "lucide-react";
import { Navbar } from "@/Components/Navbar";
import { Footer } from "@/Components/Footer";
import { Input } from "@/Components/ui/input";
import Pagination from "@/Components/Pagination";
import { Button } from "@/Components/ui/button";

interface Props {
    practicums: {
        data: any[];
        links: any[];
    };
    filters: { search?: string };
}

export default function PracticumIndex({ practicums, filters }: Props) {
    const [search, setSearch] = useState(filters.search || "");

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            if (search !== (filters.search || "")) {
                router.get(
                    route("k3.practicums.index"),
                    { search },
                    { preserveState: true, replace: true }
                );
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [search]);

    return (
        <div className="min-h-screen bg-background font-sans text-foreground flex flex-col">
            <Head title="Daftar Praktikum" />
            <Navbar />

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

                    {/* Practicums Grid */}
                    {practicums.data.length > 0 ? (
                        <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {practicums.data.map((practicum: any) => (
                                    <Link key={practicum.id} href={route('k3.practicum.show', practicum.id)}>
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

                            {/* Pagination */}
                            <Pagination links={practicums.links} />
                        </>
                    ) : (
                        <div className="text-center py-20 bg-muted/20 rounded-2xl border border-dashed border-border">
                            <BookOpen className="w-10 h-10 text-muted-foreground mx-auto mb-4 opacity-50" />
                            <h3 className="text-lg font-medium text-foreground">Tidak ada praktikum ditemukan</h3>
                            <p className="text-muted-foreground">Coba kata kunci pencarian yang lain.</p>
                        </div>
                    )}
                </div>
            </div>

            <Footer />
        </div>
    );
}
