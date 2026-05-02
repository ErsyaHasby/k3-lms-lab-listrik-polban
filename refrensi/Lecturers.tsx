import { Head } from '@inertiajs/react';
import { Navbar } from '@/Components/Navbar';
import { Footer } from '@/Components/Footer';
import { Card, CardContent } from '@/Components/ui/card';
import { Badge } from '@/Components/ui/badge';
import { Mail, Linkedin, Instagram, GraduationCap, User } from 'lucide-react';

interface Lecturer {
    id: number;
    name: string;
    email: string;
    instagram_url?: string;
    linkedin_url?: string;
    avatar?: string;
    profile?: {
        nip?: string;
        position?: string;
        expertise?: string;
    };
}

interface Props {
    lecturers: Lecturer[];
}

export default function Lecturers({ lecturers }: Props) {
    return (
        <>
            <Head title="Profil Dosen - BeFaraday" />
            <Navbar />

            <main className="min-h-screen bg-background">
                {/* Hero Section */}
                <section className="relative pt-32 pb-20 bg-gradient-to-b from-primary/5 to-background">
                    <div className="container mx-auto px-4 text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                            <GraduationCap className="h-8 w-8 text-primary" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                            Profil Dosen
                        </h1>
                        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                            Mengenal lebih dekat para dosen dan pengajar di Jurusan Teknik Elektro Politeknik Negeri Bandung
                        </p>
                    </div>
                </section>

                {/* Lecturers Grid */}
                <section className="py-16">
                    <div className="container mx-auto px-4">
                        {lecturers.length === 0 ? (
                            <div className="text-center py-16">
                                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted mb-4">
                                    <User className="h-10 w-10 text-muted-foreground" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">Belum Ada Data Dosen</h3>
                                <p className="text-muted-foreground">Data profil dosen akan segera ditambahkan.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {lecturers.map((lecturer) => (
                                    <Card key={lecturer.id} className="group overflow-hidden hover:shadow-lg transition-all duration-300">
                                        <CardContent className="p-6">
                                            {/* Avatar */}
                                            <div className="flex justify-center mb-4">
                                                {lecturer.avatar ? (
                                                    <img
                                                        src={`/storage/${lecturer.avatar}`}
                                                        alt={lecturer.name}
                                                        className="w-24 h-24 rounded-full object-cover border-4 border-primary/10 group-hover:border-primary/30 transition-colors"
                                                    />
                                                ) : (
                                                    <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center border-4 border-primary/10 group-hover:border-primary/30 transition-colors">
                                                        <span className="text-2xl font-bold text-primary">
                                                            {lecturer.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                                                        </span>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Info */}
                                            <div className="text-center">
                                                <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                                                    {lecturer.name}
                                                </h3>
                                                {lecturer.profile?.nip && (
                                                    <Badge variant="outline" className="mb-2 font-mono text-xs">
                                                        NIP: {lecturer.profile.nip}
                                                    </Badge>
                                                )}
                                                {lecturer.profile?.position && (
                                                    <p className="text-sm text-muted-foreground mb-2">
                                                        {lecturer.profile.position}
                                                    </p>
                                                )}
                                                {lecturer.profile?.expertise && (
                                                    <p className="text-xs text-muted-foreground line-clamp-2">
                                                        {lecturer.profile.expertise}
                                                    </p>
                                                )}
                                            </div>

                                            {/* Social Links */}
                                            <div className="flex justify-center gap-3 mt-4 pt-4 border-t">
                                                {lecturer.email && (
                                                    <a
                                                        href={`mailto:${lecturer.email}`}
                                                        className="p-2 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
                                                        title="Email"
                                                    >
                                                        <Mail className="h-4 w-4" />
                                                    </a>
                                                )}
                                                {lecturer.linkedin_url && (
                                                    <a
                                                        href={lecturer.linkedin_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="p-2 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
                                                        title="LinkedIn"
                                                    >
                                                        <Linkedin className="h-4 w-4" />
                                                    </a>
                                                )}
                                                {lecturer.instagram_url && (
                                                    <a
                                                        href={lecturer.instagram_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="p-2 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
                                                        title="Instagram"
                                                    >
                                                        <Instagram className="h-4 w-4" />
                                                    </a>
                                                )}
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
