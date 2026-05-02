import { Hero } from "@/Components/Hero";
import { AboutPreview } from "@/Components/AboutPreview";
import { Articles } from "@/Components/Articles";
import { VisionMission } from "@/Components/VisionMission";
import { Strengths } from "@/Components/Strengths";
import { Gallery } from "@/Components/Gallery";
import { Contact } from "@/Components/Contact";
import { Head } from '@inertiajs/react';
import MainLayout from "@/Layouts/MainLayout";

const Welcome = ({ articles, galleries }: { articles: any[], galleries?: any[] }) => {
    return (
        <MainLayout>
            <Head title="Home" />
            <Hero />
            <AboutPreview />
            <VisionMission />
            <Articles articles={articles} />
            <Strengths />
            <Gallery galleries={galleries} />
            <Contact />
        </MainLayout>
    );
};

export default Welcome;
