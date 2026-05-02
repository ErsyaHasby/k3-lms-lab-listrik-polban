import MainLayout from "@/Layouts/MainLayout";
import { Head } from "@inertiajs/react";
import { motion } from "framer-motion";

interface GalleryItem {
    id: number;
    title: string;
    description: string;
    image: string;
}

interface GalleryProps {
    galleries: {
        data: GalleryItem[];
        links: any[];
    };
}

export default function GalleryPage({ galleries }: GalleryProps) {
    return (
        <MainLayout>
            <Head title="Gallery" />

            <section className="py-20 pt-32 min-h-screen">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16 animate-fade-in">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            Our <span className="text-gradient">Gallery</span>
                        </h1>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Explore our moments and achievements.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {galleries.data.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative overflow-hidden rounded-xl shadow-card aspect-[4/3] cursor-pointer"
                            >
                                <img
                                    src={`/storage/${item.image}`}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                    <h3 className="text-white font-bold text-xl mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                        {item.title}
                                    </h3>
                                    {item.description && (
                                        <div
                                            className="text-white/80 text-sm line-clamp-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75 prose prose-invert max-w-none"
                                            dangerouslySetInnerHTML={{ __html: item.description }}
                                        />
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {galleries.data.length === 0 && (
                        <div className="text-center py-20 text-muted-foreground">
                            No photos available yet.
                        </div>
                    )}
                </div>
            </section>
        </MainLayout>
    );
}
