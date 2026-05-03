import MainLayout from "@/Layouts/MainLayout";
import { About } from "@/Components/About";
import { Head } from "@inertiajs/react";

export default function AboutPage({ aboutGalleries = [], ikaGalleries = [] }: { aboutGalleries?: any[], ikaGalleries?: any[] }) {
    return (
        <MainLayout>
            <Head title="About Us" />
            <div className="pt-20">
                <About aboutGalleries={aboutGalleries} ikaGalleries={ikaGalleries} />
            </div>
        </MainLayout>
    );
}
