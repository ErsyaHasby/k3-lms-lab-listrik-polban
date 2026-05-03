import { Navbar } from '@/Components/Navbar';

export default function AuthenticatedLayout({ header, children }) {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            {header && (
                <header className="bg-white shadow pt-20">
                    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                        {header}
                    </div>
                </header>
            )}

            <main className="pt-20">
                {children}
            </main>
        </div>
    );
}
