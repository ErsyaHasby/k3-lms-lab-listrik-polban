import { Head, Link } from "@inertiajs/react";

export default function Welcome({ auth, laravelVersion, phpVersion }) {
    const handleImageError = () => {
        document
            .getElementById("screenshot-container")
            ?.classList.add("!hidden");
        document.getElementById("docs-card")?.classList.add("!row-span-1");
        document
            .getElementById("docs-card-content")
            ?.classList.add("!flex-row");
        document.getElementById("background")?.classList.add("!hidden");
    };

    return (
        <>
            <Head title="Welcome" />
            <div className="bg-gray-50 text-black/50 dark:bg-black dark:text-white/50">
                <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col items-center justify-center px-6 py-4 sm:py-12 lg:px-8">
                    <h1 className="text-3xl"> GUA GANTENG BANGET JING!</h1>
                    <h1>EMANG LEGAL KAYA GITU?</h1>
                    <a
                        href="/admin"
                        className="mt-4 px-7 py-3 bg-slate-600 rounded-3xl"
                    >
                        DASHBOARD
                    </a>
                </div>
            </div>
        </>
    );
}
