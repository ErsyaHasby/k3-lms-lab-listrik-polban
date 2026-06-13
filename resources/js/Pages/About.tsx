import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import GuestLayout from '@/Layouts/GuestLayout';
import { Navbar } from '@/Components/Navbar';
import { Head, usePage } from '@inertiajs/react';
import {
    Info,
    User,
    GraduationCap,
    Instagram,
    Linkedin,
    Mail,
    MapPin,
    ExternalLink,
    ChevronRight,
    Award,
    BookOpen,
    Users,
    Shield,
} from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { Badge } from '@/Components/ui/badge';

export default function About() {
    const { auth } = usePage<any>().props;

    const content = (
        <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8 space-y-24">
            {/* Hero Section - Background & Title */}
            <div className="relative p-12 md:p-16 rounded-[3rem] bg-foreground text-background overflow-hidden group">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full -mr-48 -mt-48 blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full -ml-32 -mb-32 blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>

                <div className="relative z-10 max-w-4xl space-y-8 text-center md:text-left mx-auto md:mx-0">
                    <Badge className="bg-primary text-white border-0 px-4 py-1.5 text-[10px] font-black uppercase tracking-widest">Tentang Proyek</Badge>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
                        Implementasi sistem edukasi k3 berbasis website dengan metode hirarc di lab instalasi dan distribusi POLBAN.
                    </h1>
                    <p className="text-lg text-muted-foreground leading-relaxed font-medium max-w-2xl mx-auto md:mx-0">
                        Inovasi digital untuk modernisasi edukasi keselamatan kerja (K3) dan manajemen logbook praktikum melalui integrasi metode HIRARC.
                    </p>
                    <div className="flex flex-wrap justify-center md:justify-start gap-4">
                        <div className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-xl bg-white/10 border border-white/10">
                            <GraduationCap className="w-3.5 h-3.5 text-primary" />
                            TUGAS AKHIR 2026
                        </div>
                    </div>
                </div>
            </div>

            {/* Project Context & Description */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-8">
                    <div className="flex flex-col gap-2">
                        <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Konteks Pengembangan</p>
                        <h2 className="text-3xl font-black text-foreground tracking-tight">Latar Belakang Proyek</h2>
                    </div>
                    <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground leading-relaxed">
                        <p style={{ textAlign: 'justify' }}>
                            Proyek ini merupakan bagian dari Tugas Akhir Program Studi D3 Teknik Listrik, Jurusan Teknik Elektro, Politeknik Negeri Bandung. Kegiatan praktikum di Laboratorium Instalasi Listrik dan Sistem Distribusi Tenaga Listrik memiliki potensi bahaya yang tinggi, terutama risiko kelistrikan seperti arus kejut listrik, hubung singkat, dan kesalahan pengoperasian peralatan.
                        </p>
                        <p style={{ textAlign: 'justify' }}>
                            Saat ini, edukasi Kesehatan dan Keselamatan Kerja (K3) di laboratorium masih disampaikan secara lisan dan belum didukung oleh media yang terstruktur. Kondisi ini membuat informasi K3 hanya diterima saat praktikum berlangsung dan tidak dapat diakses kembali oleh mahasiswa sebagai referensi.
                        </p>
                        <p style={{ textAlign: 'justify' }}>
                            Untuk mengatasi permasalahan tersebut, dikembangkan sistem edukasi K3 berbasis website dengan mengadopsi metode HIRARC (Hazard Identification, Risk Assessment, and Risk Control). Sistem ini menyajikan materi berdasarkan hasil identifikasi bahaya, penilaian risiko, serta pengendalian yang sesuai, sehingga diharapkan dapat meningkatkan pemahaman dan kesadaran mahasiswa terhadap keselamatan kerja di laboratorium.
                        </p>
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="p-8 rounded-[2rem] bg-primary/5 border border-primary/10 space-y-6">
                        <h3 className="text-lg font-black text-foreground uppercase tracking-widest flex items-center gap-2">
                            <Info className="w-4 h-4 text-primary" />
                            Informasi Akademik
                        </h3>
                        <div className="space-y-4">
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Institusi</p>
                                <p className="text-sm font-bold text-foreground">Politeknik Negeri Bandung</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Jurusan</p>
                                <p className="text-sm font-bold text-foreground">Teknik Elektro</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Program Studi</p>
                                <p className="text-sm font-bold text-foreground">D3-Teknik Listrik</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Tahun Akademik</p>
                                <p className="text-sm font-bold text-foreground">2023 / 2024</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Profiles Section - Separated Layout */}
            <div className="space-y-24">
                {/* Student Profile Section */}
                <div className="space-y-12">
                    <div className="flex flex-col gap-2">
                        <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">The Developer</p>
                        <h2 className="text-3xl font-black text-foreground tracking-tight">Profil Mahasiswa</h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white dark:bg-card p-8 rounded-[3rem] border border-border/50 shadow-sm overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>

                        <div className="lg:col-span-4">
                            <div className="relative overflow-hidden rounded-[2.5rem] aspect-[4/5] shadow-2xl">
                                <img
                                    src="/images/profiles/bhara.jpeg"
                                    alt="Bhara Hadi Nugraha"
                                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                                />
                            </div>
                        </div>
                        <div className="lg:col-span-8 space-y-6">
                            <div className="space-y-2">
                                <Badge className="bg-primary/10 text-primary border-0 px-3 py-1 text-[10px] font-black uppercase tracking-widest">Mahasiswa</Badge>
                                <h3 className="text-4xl font-black text-foreground">Bhara Hadi Nugraha</h3>
                                <p className="text-lg font-bold text-muted-foreground uppercase tracking-widest">NIM 231321036</p>
                            </div>
                            <p className="text-muted-foreground leading-relaxed max-w-2xl">
                                Mahasiswa semester akhir Program Studi D3-Teknik Listrik yang memiliki minat besar dalam integrasi teknologi digital untuk meningkatkan standar keselamatan kerja di lingkungan industri dan pendidikan.
                            </p>
                            <div className="flex flex-wrap gap-4 pt-2">
                                <a
                                    href="https://www.instagram.com/bharangrh"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-secondary/50 text-foreground hover:bg-primary hover:text-white transition-all font-bold text-sm group"
                                >
                                    <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                    @bharangrh
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/bhara-hadi-nugraha-488075278"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-secondary/50 text-foreground hover:bg-primary hover:text-white transition-all font-bold text-sm group"
                                >
                                    <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                    LinkedIn Profile
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Supervisors Section - Portrait Cards */}
                <div className="space-y-12">
                    <div className="flex flex-col gap-2">
                        <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">The Mentors</p>
                        <h2 className="text-3xl font-black text-foreground tracking-tight">Dosen Pembimbing</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
                        {[
                            {
                                name: "Dr. Ir. Toto Tohir, S.T., M.T., IPM., ASEAN Eng",
                                role: "Dosen Pembimbing Utama",
                                image: "/images/profiles/toto.jpeg",
                                desc: "Dosen Jurusan Teknik Elektro Politeknik Negeri Bandung dengan kepakaran di bidang Ketenagalistrikan dan Manajemen Energi."
                            },
                            {
                                name: "Ir. Yudi Prana Hikmat, S.T., M.T.",
                                role: "Dosen Pembimbing Pendamping",
                                image: "/images/profiles/yudi.jpeg",
                                desc: "Dosen Pembimbing Pendamping: Dosen Jurusan Teknik Elektro Politeknik Negeri Bandung dengan kepakaran di bidang Ketenagalistrikan dan Distribusi Listrik."
                            }
                        ].map((supervisor, i) => (
                            <div key={i} className="group p-8 rounded-[3rem] bg-white dark:bg-card border border-border/50 shadow-sm hover:border-primary/30 transition-all duration-500 flex flex-col gap-8 items-center text-center">
                                <div className="w-full aspect-[4/5] relative overflow-hidden rounded-[2.5rem] shadow-xl">
                                    <img
                                        src={supervisor.image}
                                        alt={supervisor.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                </div>
                                <div className="space-y-4">
                                    <Badge className="bg-secondary text-foreground border-0 px-3 py-1 text-[10px] font-black uppercase tracking-widest">{supervisor.role}</Badge>
                                    <h3 className="text-xl md:text-2xl font-black text-foreground group-hover:text-primary transition-colors leading-tight px-2">{supervisor.name}</h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed max-w-sm mx-auto">{supervisor.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer Call to Action */}
            <div className="p-12 rounded-[3rem] bg-primary text-white text-center space-y-8 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mt-32 blur-3xl"></div>
                <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                    <h2 className="text-3xl font-black tracking-tight">Butuh Bantuan atau Ada Pertanyaan?</h2>
                    <p className="text-primary-foreground/80 font-medium text-sm md:text-base">
                        Kami siap membantu Anda memahami lebih lanjut mengenai implementasi sistem K3 ini. Kunjungi pusat bantuan kami untuk dokumentasi lengkap.
                    </p>
                    <a href="/dokumentasi" className="inline-flex items-center gap-2 bg-white text-primary font-black px-8 py-4 rounded-2xl hover:bg-foreground hover:text-white transition-all shadow-xl shadow-black/10 group">
                        BUKA PUSAT BANTUAN <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>
            </div>
        </div>
    );

    return auth.user ? (
        <AuthenticatedLayout>
            <Head title="Tentang" />
            <div className="bg-background min-h-screen">
                {content}
            </div>
        </AuthenticatedLayout>
    ) : (
        <div className="min-h-screen bg-background">
            <Head title="Tentang" />
            <Navbar isSPA={false} />
            <div className="pt-20">
                {content}
            </div>
        </div>
    );
}
