import { Navbar } from '@/Components/Navbar';
import K3MobileBottomNav from '@/Components/K3MobileBottomNav';
import { Head, useForm, usePage } from '@inertiajs/react';
import { HelpCircle, MessageSquare, Send, ChevronDown } from 'lucide-react';
import { FormEventHandler, useState } from 'react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Textarea } from '@/Components/ui/textarea';
import InputError from '@/Components/InputError';
import { toast } from 'sonner';

interface Faq {
    id: number;
    question: string;
    answer: string;
}

export default function HelpCenter({ faqs = [], status }: { faqs: Faq[]; status?: string }) {
    const { auth } = usePage<any>().props;
    const { data, setData, post, processing, errors, reset } = useForm({
        name: auth?.user ? auth.user.name : '',
        email: auth?.user ? auth.user.email : '',
        message: '',
    });

    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('dokumentasi.store'), {
            onSuccess: () => {
                reset('message');
                toast.success('Pesan Anda berhasil dikirim.');
            },
        });
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-sans text-zinc-900">
            <Head title="Pusat Bantuan K3" />
            <Navbar />

            <main className="mx-auto max-w-[1280px] px-4 sm:px-6 pt-28 pb-24 lg:pb-16">
                <header className="mb-10 max-w-2xl">
                    <p className="text-xs font-semibold text-red-700 mb-2">Pusat Bantuan</p>
                    <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight">
                        Pertanyaan Umum & Kontak Lab
                    </h1>
                    <p className="mt-3 text-base text-zinc-600 leading-relaxed">
                        Temukan jawaban terkait pre-test, access card, logbook, atau kirim pesan langsung ke admin dan teknisi laboratorium.
                    </p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* FAQ List */}
                    <section className="lg:col-span-7 space-y-3" aria-label="Daftar Pertanyaan Umum">
                        <div className="flex items-center gap-2 mb-3">
                            <HelpCircle className="h-5 w-5 text-red-600" aria-hidden="true" />
                            <h2 className="font-heading text-xl font-bold text-zinc-900">
                                Pertanyaan yang Sering Diajukan
                            </h2>
                        </div>

                        {faqs.length === 0 ? (
                            <div className="rounded-xl border border-zinc-200 bg-white p-6 text-center">
                                <p className="text-sm font-medium text-zinc-700">Belum ada FAQ yang dipublikasikan.</p>
                                <p className="mt-1 text-xs text-zinc-500">
                                    Gunakan formulir di samping jika Anda membutuhkan bantuan terkait praktikum atau akun.
                                </p>
                            </div>
                        ) : (
                            faqs.map((faq) => {
                                const isOpen = openFaq === faq.id;
                                return (
                                    <div
                                        key={faq.id}
                                        className="rounded-xl border border-zinc-200 bg-white overflow-hidden"
                                    >
                                        <button
                                            type="button"
                                            aria-expanded={isOpen}
                                            onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                                            className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-red-50/40 transition-colors"
                                        >
                                            <span className="font-heading text-sm sm:text-base font-semibold text-zinc-900">
                                                {faq.question}
                                            </span>
                                            <ChevronDown
                                                className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200 ${
                                                    isOpen ? 'rotate-180 text-red-600' : ''
                                                }`}
                                                aria-hidden="true"
                                            />
                                        </button>
                                        {isOpen && (
                                            <div className="border-t border-zinc-100 px-5 py-4 text-sm text-zinc-600 leading-relaxed bg-white">
                                                {faq.answer}
                                            </div>
                                        )}
                                    </div>
                                );
                            })
                        )}
                    </section>

                    {/* Contact Form */}
                    <section className="lg:col-span-5 rounded-xl border border-zinc-200 bg-white p-6" aria-label="Formulir Bantuan">
                        <div className="flex items-center gap-2 mb-2">
                            <MessageSquare className="h-5 w-5 text-red-600" aria-hidden="true" />
                            <h2 className="font-heading text-lg font-bold text-zinc-900">
                                Kirim Pesan ke Admin / Teknisi
                            </h2>
                        </div>
                        <p className="text-sm text-zinc-600 mb-5">
                            Mengalami kendala login, barcode meja, atau akses praktikum? Sampaikan detailnya di sini.
                        </p>

                        {status && (
                            <div className="mb-4 rounded-lg border border-green-200 bg-[#F0FDF4] p-3 text-sm font-medium text-green-800">
                                {status}
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-4">
                            <div>
                                <label htmlFor="help-name" className="block text-sm font-medium text-zinc-800 mb-1.5">
                                    Nama Lengkap
                                </label>
                                <Input
                                    id="help-name"
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="Nama Anda"
                                    required
                                    className="min-h-[44px] border-zinc-300 focus-visible:ring-red-500"
                                />
                                <InputError message={errors.name} className="mt-1" />
                            </div>

                            <div>
                                <label htmlFor="help-email" className="block text-sm font-medium text-zinc-800 mb-1.5">
                                    Email Polban / Aktif
                                </label>
                                <Input
                                    id="help-email"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="nama@polban.ac.id"
                                    required
                                    className="min-h-[44px] border-zinc-300 focus-visible:ring-red-500"
                                />
                                <InputError message={errors.email} className="mt-1" />
                            </div>

                            <div>
                                <label htmlFor="help-message" className="block text-sm font-medium text-zinc-800 mb-1.5">
                                    Pesan atau Kendala
                                </label>
                                <Textarea
                                    id="help-message"
                                    value={data.message}
                                    onChange={(e) => setData('message', e.target.value)}
                                    placeholder="Jelaskan kendala atau pertanyaan Anda..."
                                    rows={4}
                                    required
                                    className="border-zinc-300 focus-visible:ring-red-500"
                                />
                                <InputError message={errors.message} className="mt-1" />
                            </div>

                            <Button
                                type="submit"
                                disabled={processing}
                                className="min-h-[44px] w-full bg-red-600 hover:bg-red-700 text-white font-semibold gap-2"
                            >
                                <Send className="h-4 w-4" aria-hidden="true" />
                                {processing ? 'Mengirim...' : 'Kirim Pesan'}
                            </Button>
                        </form>
                    </section>
                </div>
            </main>

            <K3MobileBottomNav user={auth?.user} />
        </div>
    );
}
