import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import GuestLayout from '@/Layouts/GuestLayout';
import { Navbar } from '@/Components/Navbar';
import { Head, useForm, usePage } from '@inertiajs/react';
import { BookOpen, HelpCircle, MessageSquare, Send, ChevronDown, Zap, Shield, FileText, Smartphone, BarChart3, Clock, ChevronRight } from 'lucide-react';
import { FormEventHandler, useState } from 'react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Textarea } from '@/Components/ui/textarea';
import InputError from '@/Components/InputError';
import { toast } from 'sonner';
import { Badge } from '@/Components/ui/badge';

interface Faq {
    id: number;
    question: string;
    answer: string;
}

interface Guideline {
    id: number;
    title: string;
    content: string;
    icon?: string;
}

export default function Documentation({ faqs, guidelines, status }: { faqs: Faq[], guidelines: Guideline[], status?: string }) {
    const { auth } = usePage<any>().props;
    const { data, setData, post, processing, errors, reset } = useForm({
        name: auth.user ? auth.user.name : '',
        email: auth.user ? auth.user.email : '',
        message: '',
    });

    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('dokumentasi.store'), {
            onSuccess: () => {
                reset('message');
                toast.success('Pesan Anda berhasil dikirim!');
            },
        });
    };

    const content = (
        <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8 space-y-16">
            {/* Premium Hero Header */}
            <div className="relative p-12 rounded-[3rem] bg-foreground text-background overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 rounded-full -ml-32 -mb-32 blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
                
                <div className="relative z-10 max-w-3xl">
                    <Badge className="bg-primary text-white border-0 px-4 py-1.5 mb-6 text-[10px] font-black uppercase tracking-widest">Pusat Eksplorasi & Bantuan</Badge>
                    <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-6 leading-[1.1]">
                        Kenali Fitur & <span className="text-primary italic">Kemudahan</span> Kami.
                    </h1>
                    <p className="text-lg text-muted-foreground leading-relaxed font-medium">
                        Sistem Manajemen K3 Lab Listrik Polban dirancang untuk menyederhanakan administrasi praktikum Anda melalui teknologi digital yang intuitif dan aman.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Main Content Area (8 cols) */}
                <div className="lg:col-span-8 space-y-20">
                    
                    {/* Feature Showcase Grid */}
                    <section>
                        <div className="flex flex-col gap-2 mb-10">
                            <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Fitur Utama</p>
                            <h2 className="text-3xl font-black text-foreground tracking-tight">Eksplorasi Platform Kami</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[
                                { 
                                    icon: Smartphone, 
                                    title: "Smart QR Scanner", 
                                    desc: "Mulai sesi praktikum secara instan dengan memindai kode QR yang tersedia di setiap meja laboratorium.",
                                    color: "bg-blue-500" 
                                },
                                { 
                                    icon: Clock, 
                                    title: "Riwayat Digital", 
                                    desc: "Pantau seluruh aktivitas dan riwayat praktikum Anda secara terorganisir dalam satu halaman dashboard.",
                                    color: "bg-purple-500" 
                                },
                                { 
                                    icon: Shield, 
                                    title: "Verifikasi K3", 
                                    desc: "Selesaikan pre-test K3 secara digital untuk memastikan standar keselamatan kerja terpenuhi sebelum praktikum.",
                                    color: "bg-emerald-500" 
                                },
                                { 
                                    icon: FileText, 
                                    title: "Ekspor Laporan", 
                                    desc: "Unduh rekapitulasi logbook Anda dalam format PDF atau Excel kapan saja untuk keperluan administrasi.",
                                    color: "bg-amber-500" 
                                }
                            ].map((f, i) => (
                                <div key={i} className="group p-8 rounded-[2rem] bg-white dark:bg-card border border-border/50 shadow-sm hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
                                    <div className={`w-12 h-12 rounded-2xl ${f.color}/10 ${f.color.replace('bg-', 'text-')} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                        <f.icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-lg font-black text-foreground mb-3">{f.title}</h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* FAQ Section */}
                    <section className="pt-8 border-t border-border/50">
                        <div className="flex flex-col gap-2 mb-10">
                            <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Pertanyaan Umum</p>
                            <h2 className="text-3xl font-black text-foreground tracking-tight">F.A.Q</h2>
                        </div>
                        
                        <div className="space-y-4">
                            {faqs.length > 0 ? faqs.map((faq) => (
                                <div key={faq.id} className="group bg-white dark:bg-card rounded-2xl shadow-sm border border-border/50 overflow-hidden hover:border-primary/30 transition-colors">
                                    <button
                                        onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                                        className="w-full px-8 py-6 flex items-center justify-between text-left focus:outline-none"
                                    >
                                        <span className="font-bold text-foreground group-hover:text-primary transition-colors">{faq.question}</span>
                                        <div className={`p-1.5 rounded-lg transition-all ${openFaq === faq.id ? 'bg-primary text-white rotate-180' : 'bg-muted text-muted-foreground'}`}>
                                            <ChevronDown className="w-4 h-4" />
                                        </div>
                                    </button>
                                    
                                    <div className={`px-8 pb-6 text-sm text-muted-foreground leading-relaxed transition-all ${openFaq === faq.id ? 'block animate-in slide-in-from-top-2 duration-300' : 'hidden'}`}>
                                        <div className="pt-4 border-t border-border/50">
                                            {faq.answer}
                                        </div>
                                    </div>
                                </div>
                            )) : (
                                <div className="py-12 flex flex-col items-center justify-center text-center px-6 rounded-[2rem] border border-dashed border-border/50">
                                    <HelpCircle className="h-10 w-10 text-muted-foreground/30 mb-4" />
                                    <p className="text-xs font-bold text-muted-foreground/60 uppercase tracking-widest">Belum Ada Pertanyaan</p>
                                </div>
                            )}
                        </div>
                    </section>
                </div>

                {/* Contact Section (Fixed navbar overlap resolved with top-24) */}
                <div className="lg:col-span-4">
                    <div className="bg-white dark:bg-card rounded-[2rem] shadow-xl shadow-primary/5 border border-border/50 p-8 sticky top-24 overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full pointer-events-none"></div>
                        
                        <div className="relative z-10">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="p-3 rounded-2xl bg-primary text-white shadow-lg shadow-primary/30">
                                    <MessageSquare className="w-6 h-6" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-black text-foreground tracking-tight">Hubungi Admin</h2>
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Respon dalam 24 jam</p>
                                </div>
                            </div>
                            
                            {status && (
                                <div className="mb-6 p-4 bg-green-500/10 text-green-500 rounded-2xl text-xs font-bold flex items-center gap-2">
                                    <Zap className="h-4 w-4" />
                                    {status}
                                </div>
                            )}

                            <form onSubmit={submit} className="space-y-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Nama Lengkap</label>
                                    <Input
                                        id="name"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        required
                                        className="h-11 rounded-xl border-border/50 bg-muted/30 focus:bg-background transition-colors"
                                        placeholder="Nama Anda..."
                                    />
                                    <InputError message={errors.name} />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Email Institusi</label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        required
                                        className="h-11 rounded-xl border-border/50 bg-muted/30 focus:bg-background transition-colors"
                                        placeholder="nim@polban.ac.id"
                                    />
                                    <InputError message={errors.email} />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Pesan / Kendala</label>
                                    <Textarea
                                        id="message"
                                        value={data.message}
                                        onChange={(e) => setData('message', e.target.value)}
                                        required
                                        rows={4}
                                        className="rounded-xl border-border/50 bg-muted/30 focus:bg-background transition-colors resize-none"
                                        placeholder="Ceritakan kendala Anda..."
                                    />
                                    <InputError message={errors.message} />
                                </div>

                                <Button type="submit" disabled={processing} className="w-full h-12 rounded-xl font-black text-sm shadow-lg shadow-primary/20 group">
                                    <Send className="w-4 h-4 mr-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    {processing ? 'Mengirim...' : 'KIRIM PESAN'}
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    return auth.user ? (
        <AuthenticatedLayout
            header={<h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">Dokumentasi</h2>}
        >
            <Head title="Dokumentasi & Bantuan" />
            {content}
        </AuthenticatedLayout>
    ) : (
        <>
            <Head title="Dokumentasi & Bantuan" />
            <div className="min-h-screen bg-background">
                <Navbar isSPA={false} />
                <div className="pt-20">
                    {content}
                </div>
            </div>
        </>
    );
}
