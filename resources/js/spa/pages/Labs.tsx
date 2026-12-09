import { useState, useEffect } from "react";
import { Navbar } from "@/Components/Navbar";
import K3MobileBottomNav from "@/Components/K3MobileBottomNav";
import QRScannerModal from "@/Components/QRScannerModal";
import {
  Shield,
  FileText,
  Download,
  QrCode,
  ExternalLink,
  LogIn,
  GraduationCap,
  Users,
  Settings,
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  BookOpen,
  ShieldAlert,
} from "lucide-react";
import { Button } from "@spa/components/ui/button";
import { authApi, contentApi } from "@spa/lib/api";
import { useQuery } from "@tanstack/react-query";

const k3GridItems = [
  {
    step: "01",
    title: "Scan QR Meja & Login",
    description:
      "Pindai barcode di meja praktikum lalu masuk menggunakan NIM/username dan kata sandi masing-masing.",
    icon: QrCode,
  },
  {
    step: "02",
    title: "Pre-Test K3 (> 90)",
    description:
      "Kerjakan pre-test K3 untuk jadwal praktikum hari ini. Skor di bawah 90 wajib mengulang hingga lulus.",
    icon: CheckCircle2,
  },
  {
    step: "03",
    title: "Terbit Access Card K3",
    description:
      "Mahasiswa yang lulus langsung mendapat Access Card digital (unduh PDF) sebagai bukti siap praktikum.",
    icon: CreditCard,
  },
  {
    step: "04",
    title: "Job Safety Analysis",
    description:
      "Pelajari potensi bahaya kelistrikan dan langkah pengendalian risiko sebelum menyentuh panel atau alat.",
    icon: ShieldAlert,
  },
  {
    step: "05",
    title: "Work Permit & Ceklis Alat",
    description:
      "Ceklis kebutuhan peralatan praktikum dan izin kerja, lalu cetak atau unduh PDF untuk peminjaman alat.",
    icon: ClipboardCheck,
  },
  {
    step: "06",
    title: "Praktikum & Logbook",
    description:
      "Laksanakan praktikum, simpan progres logbook sementara atau kumpulkan langsung untuk dinilai dosen.",
    icon: BookOpen,
  },
];

const rolePortals = [
  {
    role: "Mahasiswa",
    subtitle: "Peserta Praktikum",
    description:
      "Akses kalender jadwal praktikum, pre-test K3, access card PDF, JSA, work permit, ceklis alat, logbook, dan kelas pembelajaran.",
    href: "/login",
    cta: "Masuk Portal",
    icon: GraduationCap,
  },
  {
    role: "Dosen Pengampu",
    subtitle: "Pemantauan & Materi",
    description:
      "Pantau siapa saja yang sudah lulus pre-test dan memiliki access card, nilai logbook mahasiswa, dan tambah materi kelas.",
    href: "/login",
    cta: "Masuk Dosen",
    icon: Users,
  },
  {
    role: "Admin Lab",
    subtitle: "Pengelola Sistem",
    description:
      "Unggah kalender akademik, kelola jadwal praktikum, video safety induction, soal pre-test, serta materi pembelajaran.",
    href: "/admin",
    cta: "Panel Admin",
    icon: Settings,
  },
];

const Labs = () => {
  const [isScannerOpen, setIsScannerOpen] = useState(false);

  const { data: user } = useQuery({
    queryKey: ["user"],
    queryFn: authApi.getUser,
    retry: false,
  });

  useEffect(() => {
    if (user) window.auth = { user };
  }, [user]);

  const { data: landingContent } = useQuery({
    queryKey: ["landing-content"],
    queryFn: contentApi.getLandingContent,
    retry: false,
  });

  const dynamicFiles = landingContent?.files || [];
  const dynamicSettings = landingContent?.settings || {};

  return (
    <div className="min-h-screen bg-white font-sans text-zinc-950">
      <Navbar isSPA user={user} />

      {/* Clean White Hero Header */}
      <header className="relative overflow-hidden bg-white pt-28 pb-16 md:pt-36 md:pb-24 border-b border-zinc-200">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 80% 35%, rgba(220, 38, 38, 0.06) 0%, rgba(255, 255, 255, 0) 58%)",
          }}
        />

        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid items-center gap-10 md:grid-cols-12">
            <div className="md:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-red-700">
                Jurusan Teknik Elektro · Polban
              </p>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950 leading-[1.12]">
                {dynamicSettings.hero_title_1 || "Portal K3 & Izin Praktikum"}{" "}
                <span className="text-red-600">
                  {dynamicSettings.hero_title_2 || "Lab Listrik Polban"}
                </span>
              </h1>
              <p className="max-w-xl text-base sm:text-lg text-zinc-600 leading-relaxed">
                {dynamicSettings.hero_description ||
                  "Sistem keselamatan kerja terpadu untuk pre-test K3, penerbitan Access Card, Job Safety Analysis, Work Permit, ceklis peralatan, dan logbook praktikum."}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <a
                  href={user ? "/dashboard" : "/login"}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius)] bg-red-600 px-7 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
                >
                  <LogIn className="mr-2 h-4 w-4" aria-hidden="true" />
                  {user ? "Buka Dashboard" : "Masuk Portal"}
                </a>

                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  onClick={() => setIsScannerOpen(true)}
                  className="min-h-[44px] rounded-[var(--radius)] border-zinc-300 bg-white px-7 text-zinc-950 hover:border-red-400 hover:bg-red-50 hover:text-red-700 font-semibold"
                >
                  <QrCode className="mr-2 h-4 w-4 text-red-600" aria-hidden="true" />
                  Scan QR Meja Lab
                </Button>
              </div>
            </div>

            {/* Right Quick Documents Card */}
            <div className="md:col-span-5">
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-6">
                <p className="text-xs font-semibold text-red-700">Dokumen Resmi K3</p>
                <h2 className="font-heading text-lg font-bold text-zinc-950 mt-1 mb-4">
                  Panduan & Standar Lab
                </h2>

                <div className="space-y-3">
                  {dynamicFiles.length > 0 ? (
                    dynamicFiles.map((file: any) => (
                      <a
                        key={file.id}
                        href={file.path.startsWith("http") ? file.path : `/storage/${file.path}`}
                        download={file.filename || file.title}
                        className="flex items-center gap-3.5 rounded-lg border border-zinc-200 bg-white p-3.5 hover:border-red-300 transition-colors group"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-600 text-white">
                          <FileText className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-zinc-950">{file.title}</p>
                          <p className="text-xs text-zinc-500">{file.category || "Unduh Dokumen"}</p>
                        </div>
                        <Download className="h-4 w-4 shrink-0 text-zinc-400 group-hover:text-red-600" aria-hidden="true" />
                      </a>
                    ))
                  ) : (
                    <>
                      <a
                        href="https://drive.google.com/drive/folders/1ZaFx03DY3kgpv4hqVHIU2WP37tETQc7P"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3.5 rounded-lg border border-zinc-200 bg-white p-3.5 hover:border-red-300 transition-colors group"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-600 text-white">
                          <FileText className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-zinc-950">SOP K3 Laboratorium</p>
                          <p className="text-xs text-zinc-500">Buka Folder Google Drive</p>
                        </div>
                        <ExternalLink className="h-4 w-4 shrink-0 text-zinc-400 group-hover:text-red-600" aria-hidden="true" />
                      </a>

                      <a
                        href="https://drive.google.com/drive/folders/1qwNeWsdpJzmA4t9QLQOiKfHF9elUwkui"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3.5 rounded-lg border border-zinc-200 bg-white p-3.5 hover:border-red-300 transition-colors group"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-600 text-white">
                          <Shield className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-zinc-950">Referensi Work Permit</p>
                          <p className="text-xs text-zinc-500">Izin Kerja Laboratorium</p>
                        </div>
                        <ExternalLink className="h-4 w-4 shrink-0 text-zinc-400 group-hover:text-red-600" aria-hidden="true" />
                      </a>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* White Divided Grid Section with Red Accent Icons */}
      <section className="py-16 md:py-20 bg-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-red-700 mb-2">
              Alur Persiapan K3
            </p>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-zinc-950 tracking-tight">
              Prosedur wajib sebelum praktikum dimulai
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600">
              Setiap mahasiswa melewati tahapan berikut secara berurutan agar keselamatan kerja di laboratorium listrik tetap terjaga.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-zinc-200">
            {k3GridItems.map((item) => (
              <div
                key={item.step}
                className="border-r border-b border-zinc-200 p-7 sm:p-8 flex flex-col justify-between gap-6 hover:bg-zinc-50 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-md bg-red-600 text-white">
                      <item.icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-numeric text-xs font-semibold text-zinc-500">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-zinc-950 leading-snug">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm text-zinc-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Red Accent Cards Section (3 Roles) */}
      <section className="pb-16 md:pb-20 bg-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {rolePortals.map((portal) => (
              <div
                key={portal.role}
                className="rounded-xl bg-red-600 text-white p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-red-100">
                      {portal.subtitle}
                    </span>
                    <portal.icon className="h-5 w-5 text-white" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-white">{portal.role}</h3>
                  <p className="text-sm text-red-50 leading-relaxed">{portal.description}</p>
                </div>

                <a
                  href={portal.href}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-zinc-950 px-5 text-sm font-semibold text-white hover:bg-zinc-800 transition-colors"
                >
                  {portal.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Red CTA Banner Section */}
      <section className="pb-16 md:pb-20 bg-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="rounded-2xl bg-red-600 text-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-red-100">
                Mulai Praktikum
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
                Sudah berada di meja laboratorium?
              </h2>
              <p className="text-sm sm:text-base text-red-50">
                Pindai QR meja Anda atau masuk ke portal untuk mengecek jadwal hari ini dan mengerjakan pre-test K3.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <Button
                type="button"
                onClick={() => setIsScannerOpen(true)}
                className="min-h-[44px] rounded-md bg-zinc-950 px-6 text-sm font-semibold text-white hover:bg-zinc-800"
              >
                <QrCode className="mr-2 h-4 w-4 text-red-400" aria-hidden="true" />
                Scan QR Sekarang
              </Button>
              <a
                href="/video-safety"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-white px-6 text-sm font-semibold text-zinc-950 hover:bg-zinc-100 transition-colors"
              >
                Tonton Video Safety
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Black Footer */}
      <footer className="bg-zinc-950 text-white border-t border-zinc-800 pb-24 lg:pb-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-zinc-800">
            <div className="flex items-center gap-3">
              <img
                src="/images/LOGO_JTE.png"
                alt="Logo Jurusan Teknik Elektro Polban"
                width={36}
                height={36}
                className="h-9 w-auto object-contain rounded-md bg-white p-0.5"
              />
              <span className="font-heading font-extrabold text-lg text-white">
                K3 Lab Listrik Polban.
              </span>
            </div>

            <nav aria-label="Navigasi Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-zinc-300">
              <a href="/" className="hover:text-red-400 transition-colors">Beranda</a>
              <a href="/video-safety" className="hover:text-red-400 transition-colors">Video Safety</a>
              <a href="/dokumentasi" className="hover:text-red-400 transition-colors">Dokumentasi</a>
              <a href="/pusat-bantuan" className="hover:text-red-400 transition-colors">Pusat Bantuan</a>
              <a href="/about" className="hover:text-red-400 transition-colors">Tentang</a>
            </nav>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-400">
            <p>Jurusan Teknik Elektro, Politeknik Negeri Bandung. Jl. Gegerkalong Hilir, Ciwaruga.</p>
            <p>
              &copy; 2026 K3 Lab System · Developed by{" "}
              <a
                href="https://jejak-zaidan.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white hover:text-red-400 underline"
              >
                Jejak Creative
              </a>
            </p>
          </div>
        </div>
      </footer>

      <K3MobileBottomNav user={user} onOpenScanner={() => setIsScannerOpen(true)} />
      <QRScannerModal isOpen={isScannerOpen} onClose={() => setIsScannerOpen(false)} />
    </div>
  );
};

export default Labs;
