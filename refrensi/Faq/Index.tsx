import { Head } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/Components/ui/accordion";

interface Faq {
    id: number;
    pertanyaan: string;
    jawaban: string;
}

interface FaqCategory {
    id: number;
    nama: string;
    faqs: Faq[];
}

interface Props {
    categories: FaqCategory[];
}

export default function Index({ categories }: Props) {
    return (
        <MainLayout>
            <Head title="FAQ" />

            <div className="container mx-auto px-4 pt-40 pb-20 min-h-screen">
                <div className="max-w-3xl mx-auto space-y-12">

                    <div className="text-center space-y-4">
                        <h1 className="text-4xl font-bold tracking-tight text-foreground">
                            Frequently Asked Questions
                        </h1>
                        <p className="text-muted-foreground text-lg">
                            Pertanyaan yang sering diajukan seputar Himpunan, Akademik, dan Kemahasiswaan.
                        </p>
                    </div>

                    <div className="space-y-10">
                        {categories.map((category) => (
                            category.faqs.length > 0 && (
                                <div key={category.id} className="space-y-4">
                                    <h2 className="text-2xl font-semibold text-primary/80 border-b border-border/50 pb-2">
                                        {category.nama}
                                    </h2>

                                    <Accordion type="single" collapsible className="w-full">
                                        {category.faqs.map((faq) => (
                                            <AccordionItem key={faq.id} value={`item-${faq.id}`}>
                                                <AccordionTrigger className="text-left hover:text-primary transition-colors text-base font-medium">
                                                    {faq.pertanyaan}
                                                </AccordionTrigger>
                                                <AccordionContent className="text-muted-foreground leading-relaxed">
                                                    {faq.jawaban}
                                                </AccordionContent>
                                            </AccordionItem>
                                        ))}
                                    </Accordion>
                                </div>
                            )
                        ))}

                        {categories.length === 0 && (
                            <div className="text-center py-12 text-muted-foreground">
                                Belum ada FAQ yang ditambahkan.
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </MainLayout>
    );
}
