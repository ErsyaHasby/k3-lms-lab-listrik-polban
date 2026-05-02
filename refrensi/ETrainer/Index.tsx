import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head } from '@inertiajs/react';
import { Card, CardContent } from '@/Components/ui/card';
import { Button } from '@/Components/ui/button';
import { ExternalLink, GraduationCap, Image as ImageIcon } from 'lucide-react';

interface ETrainer {
    id: number;
    name: string;
    description: string | null;
    url: string;
    image: string | null;
}

interface Props {
    auth: any;
    etrainers: ETrainer[];
}

export default function ETrainerIndex({ auth, etrainers }: Props) {
    return (
        <DashboardLayout user={auth.user}>
            <Head title="E-Trainer" />

            <div className="space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
                        <GraduationCap className="h-8 w-8 text-primary" />
                        E-Trainer
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Akses berbagai platform pembelajaran eksternal untuk meningkatkan skill kamu
                    </p>
                </div>

                {/* E-Trainer Grid */}
                {etrainers.length === 0 ? (
                    <Card>
                        <CardContent className="py-12 text-center">
                            <GraduationCap className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-lg font-semibold mb-2">Belum Ada E-Trainer</h3>
                            <p className="text-muted-foreground">
                                E-Trainer akan segera ditambahkan oleh admin.
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {etrainers.map((trainer) => (
                            <a
                                key={trainer.id}
                                href={trainer.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block group"
                            >
                                <Card className="h-full overflow-hidden transition-all hover:shadow-lg hover:border-primary/50">
                                    {/* Thumbnail */}
                                    <div className="aspect-video bg-muted relative overflow-hidden">
                                        {trainer.image ? (
                                            <img
                                                src={trainer.image}
                                                alt={trainer.name}
                                                className="w-full h-full object-cover transition-transform group-hover:scale-105"
                                                onError={(e) => {
                                                    e.currentTarget.style.display = 'none';
                                                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                                                }}
                                            />
                                        ) : null}
                                        <div className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5 ${trainer.image ? 'hidden' : ''}`}>
                                            <ImageIcon className="h-12 w-12 text-muted-foreground/50" />
                                        </div>
                                        {/* Overlay on hover */}
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                                                <div className="bg-primary text-primary-foreground rounded-full p-3">
                                                    <ExternalLink className="h-5 w-5" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <CardContent className="p-4">
                                        <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-1">
                                            {trainer.name}
                                        </h3>
                                        {trainer.description && (
                                            <p className="text-sm text-muted-foreground line-clamp-2">
                                                {trainer.description}
                                            </p>
                                        )}
                                        <div className="mt-4 flex items-center text-sm text-primary">
                                            <span>Buka E-Trainer</span>
                                            <ExternalLink className="h-4 w-4 ml-1" />
                                        </div>
                                    </CardContent>
                                </Card>
                            </a>
                        ))}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
