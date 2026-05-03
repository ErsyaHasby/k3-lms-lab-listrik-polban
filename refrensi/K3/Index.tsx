import { useState, useEffect } from "react";
import { Link, Head, router } from "@inertiajs/react";
import { Beaker, FlaskConical, Microscope, Shield, BookOpen, CheckCircle2, QrCode } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { Navbar } from "@/Components/Navbar";
import { Footer } from "@/Components/Footer";

const iconMap: Record<string, any> = {
    Beaker,
    FlaskConical,
    Microscope,
    Shield,
};

const features = [
    {
        icon: Shield,
        title: "Keselamatan Terjamin",
        description: "Instruksi K3 yang komprehensif",
    },
    {
        icon: BookOpen,
        title: "Modul Terstruktur",
        description: "Panduan praktikum step-by-step",
    },
    {
        icon: CheckCircle2,
        title: "Checklist Lengkap",
        description: "Pastikan semua peralatan siap",
    },
];

const howItWorksSteps = [
    {
        step: "01",
        title: "Pindai QR di laboratorium",
        description: "Gunakan kamera ponsel untuk memindai QR di pintu lab atau meja praktikum.",
    },
    {
        step: "02",
        title: "Ikuti instruksi K3 interaktif",
        description: "Baca instruksi keselamatan, cek peralatan, dan pahami alur praktikum sebelum mulai.",
    },
    {
        step: "03",
        title: "Catat progres di logbook digital",
        description: "Isi logbook secara digital sebagai bukti kehadiran dan progres praktikum Anda.",
    },
];

interface Props {
    labs: any[];
    randomPracticums: any[];
    videos: any[];
}

export default function K3Index({ labs, randomPracticums, videos }: Props) {
    const [showQRScanner, setShowQRScanner] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 24);
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Video logic
    const [featuredVideo, ...otherVideos] = videos || [];

    const scrollToId = (id: string) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    const nextPracticum = randomPracticums[0] || null;
    const displayedLabs = labs.slice(0, 6);
    const displayedPracticums = randomPracticums.slice(0, 6);

    return (
        <div className="min-h-screen bg-background scroll-smooth font-sans text-foreground">
            <Head title="K3 Lab System" />
            <Navbar />

            {/* Hero Section */}
            <header id="hero" className="relative isolate overflow-hidden min-h-screen flex items-center justify-center pt-16 md:pt-0">
                {/* Subtle Background - Neutral in dark mode (no blue), slightly lighter than pure black */}
                <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background to-background/80 dark:from-background dark:to-muted/20" />

                {/* Decorative subtle blobs */}
                <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl opacity-50 -z-10" />
                <div className="absolute -bottom-40 -left-24 w-72 h-72 rounded-full bg-primary/10 blur-3xl opacity-30 -z-10" />

                <div className="relative container mx-auto max-w-7xl px-4">
                    <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
                        <div className="space-y-8">
                            {/* Badge */}
                            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary border border-primary/20">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                                </span>
                                Sistem K3 Terintegrasi
                            </div>

                            {/* Title */}
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
                                Keselamatan Anda <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">
                                    Prioritas Utama Kami
                                </span>
                            </h1>

                            {/* Description */}
                            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                                Platform digital untuk memastikan setiap prosedur praktikum di laboratorium dilakukan dengan aman, terstandarisasi, dan tercatat.
                            </p>

                            {/* Buttons */}
                            <div className="flex flex-wrap gap-4">
                                <Button
                                    size="lg"
                                    onClick={() => alert("Fitur QR Scanner akan segera hadir!")}
                                    className="bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20"
                                >
                                    <QrCode className="mr-2 w-5 h-5" />
                                    Pindai QR Code
                                </Button>
                                <Button
                                    size="lg"
                                    variant="outline"
                                    className="border-input bg-background hover:bg-accent hover:text-accent-foreground"
                                    onClick={() => router.visit(route('k3.labs.index'))}
                                >
                                    Jelajahi Lab
                                </Button>
                            </div>
                        </div>

                        {/* Right Side - Floating Card */}
                        <div className="relative mt-8 md:mt-0 lg:pl-10">
                            <div className="relative w-full max-w-md ml-auto">
                                <div className="rounded-3xl bg-card border border-border/50 backdrop-blur-sm p-8 shadow-xl relative z-10">
                                    <p className="text-xs font-bold tracking-widest text-primary uppercase mb-4">
                                        Alur Praktikum
                                    </p>
                                    <h3 className="text-xl font-semibold text-foreground mb-6">
                                        Mulai dengan 3 Langkah Aman
                                    </h3>

                                    <ul className="space-y-6">
                                        {[
                                            "Pindai QR di meja praktikum",
                                            "Baca & pahami instruksi K3",
                                            "Isi Logbook & mulai praktek"
                                        ].map((step, idx) => (
                                            <li key={idx} className="flex items-start gap-4">
                                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                                                    {idx + 1}
                                                </div>
                                                <span className="text-muted-foreground pt-1">{step}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    {nextPracticum && (
                                        <div className="mt-8 pt-6 border-t border-border">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                                    <Shield className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="text-xs font-medium text-foreground">Siap Praktikum?</p>
                                                    <p className="text-xs text-muted-foreground line-clamp-1">{nextPracticum.title}</p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Decorative blob behind card */}
                                <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl -z-10"></div>
                                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/5 rounded-full blur-3xl -z-10"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Features */}
            <section className="py-16 bg-background">
                <div className="container mx-auto max-w-7xl px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl bg-card hover:bg-muted/50 transition-colors border border-border/50"
                            >
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                    <feature.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
                                <p className="text-muted-foreground text-sm">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Labs Grid */}
            <main id="labs" className="container mx-auto max-w-7xl px-4 py-16 border-t border-border/50">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
                        Pilih Laboratorium
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Pilih laboratorium untuk memulai praktikum dengan instruksi keselamatan kerja
                    </p>
                </div>

                <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                    {displayedLabs.map((lab: any) => {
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
                </section>

                <div className="flex justify-center">
                    <Button variant="outline" size="lg" onClick={() => router.visit(route('k3.labs.index'))}>
                        Lihat Semua Laboratorium
                    </Button>
                </div>
            </main>

            {/* Safety Videos */}
            {featuredVideo && (
                <section id="videos" className="py-16 bg-muted/20">
                    <div className="container mx-auto max-w-7xl px-4">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                            <div className="space-y-2">
                                <h2 className="text-3xl font-bold tracking-tight">
                                    Video Keselamatan
                                </h2>
                                <p className="text-muted-foreground text-lg max-w-2xl">
                                    Panduan visual prosedur keselamatan kerja di laboratorium
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-8 lg:grid-cols-[2fr_1fr] items-start">
                            <article className="rounded-2xl overflow-hidden bg-card border border-border shadow-sm">
                                <div className="aspect-video bg-black">
                                    <iframe
                                        src={featuredVideo.url}
                                        title={featuredVideo.title}
                                        className="w-full h-full"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        allowFullScreen
                                    />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold mb-2">{featuredVideo.title}</h3>
                                    <p className="text-muted-foreground">{featuredVideo.description}</p>
                                </div>
                            </article>

                            <div className="space-y-4">
                                {otherVideos.map((video: any, idx: number) => (
                                    <article
                                        key={idx}
                                        className="rounded-xl overflow-hidden bg-card border border-border hover:border-primary/50 transition-colors cursor-pointer group"
                                    >
                                        <div className="flex gap-4 p-3">
                                            <div className="w-32 aspect-video rounded-lg bg-black/10 flex-shrink-0 overflow-hidden">
                                                <iframe
                                                    src={video.url}
                                                    title={video.title}
                                                    className="w-full h-full pointer-events-none" // Disable interaction for thumbnail feel
                                                />
                                            </div>
                                            <div className="flex-1 py-1">
                                                <h4 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">
                                                    {video.title}
                                                </h4>
                                                <p className="text-xs text-muted-foreground mt-1 line-clamp-1">K3 Lab</p>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Random Practicums */}
            {randomPracticums.length > 0 && (
                <section className="container mx-auto max-w-7xl px-4 py-16">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold tracking-tight">
                            Praktikum Terbaru
                        </h2>
                        <Button variant="ghost" className="text-primary hover:text-primary-dark" onClick={() => router.visit(route('k3.practicums.index'))}>
                            Lihat Semua <BookOpen className="ml-2 w-4 h-4" />
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {displayedPracticums.map((practicum: any) => (
                            <Link key={practicum.id} href={`/k3/practicum/${practicum.id}`}>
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
                </section>
            )}

            <Footer />
        </div>
    );
}
