"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Captions,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Flame,
  PhoneCall,
  PlayCircle,
  PowerOff,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface LandingLabItem {
  id: string;
  code: string;
  name: string;
  description: string;
  imageUrl: string | null;
}

export interface LandingFaqItem {
  id: string;
  question: string;
  answer: string;
}

interface LandingHomeClientProps {
  isAuthenticated: boolean;
  labs: LandingLabItem[];
  introVideoUrl: string;
  introVideoTitle: string;
  faqs: LandingFaqItem[];
}

function CircuitSplit({
  topBg,
  bottomBg,
  pathD,
  nodes,
  reverse = false,
}: {
  topBg: string;
  bottomBg: string;
  pathD: string;
  nodes: { cx: number; cy: number; active?: boolean }[];
  reverse?: boolean;
}) {
  return (
    <div
      className="relative h-9 w-full overflow-hidden"
      aria-hidden="true"
    >
      <div className={cn("absolute left-0 right-0 top-0 h-1/2", topBg)} />
      <div className={cn("absolute bottom-0 left-0 right-0 h-1/2", bottomBg)} />
      <div className="absolute left-0 right-0 top-1/2 h-px bg-[#E5E5E5]" />
      <div className="relative z-10 mx-auto h-full max-w-[1200px] px-4 md:px-8">
        <svg
          className="block h-9 w-full"
          viewBox="0 0 1200 36"
          preserveAspectRatio="none"
        >
          <path d={pathD} stroke="#E5E5E5" strokeWidth="1.5" fill="none" />
          <path
            className={cn("circuit-pulse", reverse && "circuit-pulse--reverse")}
            d={pathD}
          />
          {nodes.map((node, i) => (
            <circle
              key={i}
              cx={node.cx}
              cy={node.cy}
              r="3"
              fill={node.active ? "#B91C1C" : "#E5E5E5"}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}

const DEFAULT_FLOW_STEPS = [
  {
    step: "1",
    title: "Isi pre-test",
    desc: "Lulus dengan nilai minimal > 90. Jika belum mencapai batas, kamu boleh mengulang sampai memenuhi syarat.",
  },
  {
    step: "2",
    title: "Dapatkan access card",
    desc: "Bisa diunduh dalam format PDF dan status kelulusanmu terlihat otomatis oleh dosen pengampu.",
  },
  {
    step: "3",
    title: "Baca Job Safety Analysis",
    desc: "Pahami potensi bahaya dan langkah kerja aman yang sesuai dengan modul praktikum yang akan dikerjakan.",
  },
  {
    step: "4",
    title: "Isi work permit & ceklis",
    desc: "Lengkapi work permit dan ceklis peralatan, lalu cetak untuk syarat peminjaman alat di laboratorium.",
  },
  {
    step: "5",
    title: "Mulai praktikum & logbook",
    desc: "Laksanakan praktikum sesuai prosedur keselamatan, lalu isi logbook setelah kegiatan selesai.",
  },
];

const INDUCTION_TOPICS = [
  {
    icon: Zap,
    text: "Pengenalan zona bertegangan dan penandaan panel daya",
    time: "[00:00]",
  },
  {
    icon: PowerOff,
    text: "Prosedur pemutusan daya sebelum dan sesudah merangkai",
    time: "[01:20]",
  },
  {
    icon: Flame,
    text: "Lokasi tombol Emergency Stop, APAR, dan jalur evakuasi",
    time: "[02:45]",
  },
  {
    icon: PhoneCall,
    text: "Tindakan pertama saat terjadi insiden atau gangguan listrik",
    time: "[04:10]",
  },
];

export function LandingHomeClient({
  isAuthenticated,
  labs,
  introVideoUrl,
  introVideoTitle,
  faqs,
}: LandingHomeClientProps) {
  const catalogTrackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [showCc, setShowCc] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  useEffect(() => {
    const track = catalogTrackRef.current;
    if (!track) return;

    function updateArrows() {
      if (!track) return;
      const maxScroll = track.scrollWidth - track.clientWidth;
      const tol = 4;
      if (maxScroll <= tol) {
        setCanPrev(false);
        setCanNext(false);
        return;
      }
      setCanPrev(track.scrollLeft > tol);
      setCanNext(track.scrollLeft < maxScroll - tol);
    }

    updateArrows();
    track.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => {
      track.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [labs.length]);

  function scrollCatalog(dir: -1 | 1) {
    const track = catalogTrackRef.current;
    if (!track) return;
    const step = Math.max(264, track.clientWidth * 0.75);
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  const portalHref = isAuthenticated ? "/dashboard" : "/login";

  return (
    <main id="main-content" className="flex-1 bg-white text-[#111111]">
      {/* ====================================================================
          SECTION 1: HERO (#FFFFFF)
          ==================================================================== */}
      <section className="bg-white pb-16 pt-12 lg:py-20" aria-labelledby="hero-heading">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.18fr_1fr] lg:gap-16">
            <div>
              <p className="mb-4 inline-flex items-center gap-2 text-sm font-bold text-[#B91C1C]">
                <span className="inline-block h-0.5 w-6 bg-[#B91C1C]" aria-hidden="true" />
                Laboratorium Listrik POLBAN
              </p>

              <h1
                id="hero-heading"
                className="mb-6 font-heading text-[32px] font-bold leading-[1.18] tracking-[-0.02em] text-[#111111] lg:text-[44px]"
              >
                Siap K3 sebelum menyentuh panel
              </h1>

              <p className="mb-8 max-w-[520px] text-base leading-[1.6] text-[#555555] lg:text-[20px] lg:leading-[1.5]">
                Selesaikan persiapan keselamatan sebelum praktikum di Laboratorium Listrik POLBAN.
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link
                  href={portalHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#B91C1C] px-6 py-2 text-base font-bold text-white transition-colors hover:bg-[#991B1B]"
                >
                  {isAuthenticated ? "Buka Ruang LMS" : "Masuk dan mulai persiapan"}
                </Link>

                <a
                  href="#alur-persiapan"
                  className="inline-flex min-h-[48px] items-center gap-2 border-b border-transparent py-2 text-base font-medium text-[#111111] transition-colors hover:border-[#B91C1C] hover:text-[#B91C1C]"
                >
                  <span>Lihat alurnya</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-6 text-sm text-[#555555]">
                Mahasiswa, dosen, dan admin laboratorium masuk melalui portal yang sama.
              </p>
            </div>

            {/* Right Column: Diagonal Red Panel + Circuit Accent + Lab Photo */}
            <div className="relative py-6 pl-4 lg:py-8 lg:pl-8 lg:pr-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 rounded-lg bg-[#B91C1C]"
                style={{ clipPath: "polygon(22% 0%, 100% 0%, 100% 100%, 6% 100%)" }}
              />
              <svg
                className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
                viewBox="0 0 480 400"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <polyline
                  points="0,48 64,48 64,120"
                  fill="none"
                  stroke="#111111"
                  strokeWidth="1.5"
                />
                <circle cx="0" cy="48" r="3.5" fill="#111111" />
                <circle cx="64" cy="120" r="3.5" fill="#111111" />
                <polyline
                  points="424,368 424,388 320,388"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                <circle cx="424" cy="368" r="3.5" fill="#FFFFFF" />
                <circle cx="320" cy="388" r="3.5" fill="#FFFFFF" />
              </svg>

              <div className="relative z-[2] aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#E5E5E5] bg-[#F6F6F7]">
                <img
                  src="/images/labs/instalasi.jpeg"
                  alt="Mahasiswa dan teknisi kelistrikan memeriksa peralatan laboratorium listrik POLBAN"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CIRCUIT SPLIT 1 */}
      <CircuitSplit
        topBg="bg-white"
        bottomBg="bg-[#F6F6F7]"
        pathD="M 0 18 H 260 V 7 H 500 V 29 H 860 V 18 H 1200"
        nodes={[
          { cx: 260, cy: 18 },
          { cx: 500, cy: 7, active: true },
          { cx: 860, cy: 29 },
        ]}
      />

      {/* ====================================================================
          SECTION 2: KATALOG LABORATORIUM (#F6F6F7) — Horizontal Carousel
          ==================================================================== */}
      <section
        id="katalog-lab"
        className="bg-[#F6F6F7] py-16 md:py-20"
        aria-labelledby="catalog-heading"
      >
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <p className="mb-4 inline-flex items-center gap-2 text-sm font-bold text-[#B91C1C]">
            <span className="inline-block h-0.5 w-6 bg-[#B91C1C]" aria-hidden="true" />
            Katalog Laboratorium
          </p>
          <h2
            id="catalog-heading"
            className="font-heading text-[28px] font-bold leading-[1.25] tracking-[-0.015em] text-[#111111]"
          >
            Laboratorium Listrik POLBAN
          </h2>
          <p className="mt-4 max-w-[640px] text-base text-[#555555]">
            Kenali ruang praktikum yang akan kamu gunakan beserta fokus keselamatan kerjanya sebelum memulai persiapan K3.
          </p>

          <div className="relative mt-8">
            <button
              type="button"
              onClick={() => scrollCatalog(-1)}
              aria-label="Geser katalog ke kiri"
              className={cn(
                "absolute left-2 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg border border-[#E5E5E5] bg-white text-[#111111] transition-all hover:border-[#B91C1C] hover:text-[#B91C1C] md:-left-4",
                !canPrev && "pointer-events-none invisible opacity-0"
              )}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <div
              ref={catalogTrackRef}
              tabIndex={0}
              aria-label="Daftar ruang Laboratorium Listrik POLBAN"
              className="flex snap-x snap-mandatory flex-nowrap gap-4 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {labs.map((lab) => (
                <article
                  key={lab.id}
                  className="flex w-[240px] shrink-0 snap-start flex-col overflow-hidden rounded-lg border border-[#E5E5E5] bg-white transition-colors hover:border-[#555555] md:w-[264px]"
                >
                  <div className="h-[148px] w-full shrink-0 overflow-hidden border-b border-[#E5E5E5] bg-[#F6F6F7]">
                    <img
                      src={lab.imageUrl || "/images/labs/distribusi.jpeg"}
                      alt={lab.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-4">
                    <span className="text-sm font-bold leading-[1.2] text-[#B91C1C]">
                      {lab.code}
                    </span>
                    <h3 className="font-heading text-base font-bold leading-[1.35] text-[#111111]">
                      {lab.name}
                    </h3>
                    <p className="line-clamp-3 text-sm leading-[1.5] text-[#555555]">
                      {lab.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollCatalog(1)}
              aria-label="Geser katalog ke kanan"
              className={cn(
                "absolute right-2 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg border border-[#E5E5E5] bg-white text-[#111111] transition-all hover:border-[#B91C1C] hover:text-[#B91C1C] md:-right-4",
                !canNext && "pointer-events-none invisible opacity-0"
              )}
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* CIRCUIT SPLIT 2 */}
      <CircuitSplit
        topBg="bg-[#F6F6F7]"
        bottomBg="bg-white"
        pathD="M 0 18 H 340 V 29 H 660 V 7 H 940 V 18 H 1200"
        nodes={[
          { cx: 340, cy: 29 },
          { cx: 660, cy: 7, active: true },
          { cx: 940, cy: 18 },
        ]}
        reverse
      />

      {/* ====================================================================
          SECTION 3: ALUR PERSIAPAN (#FFFFFF) — 5 Langkah Jalur Merah
          ==================================================================== */}
      <section
        id="alur-persiapan"
        className="bg-white py-16 lg:py-20"
        aria-labelledby="flow-heading"
      >
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <p className="mb-4 inline-flex items-center gap-2 text-sm font-bold text-[#B91C1C]">
            <span className="inline-block h-0.5 w-6 bg-[#B91C1C]" aria-hidden="true" />
            Alur Persiapan
          </p>
          <h2
            id="flow-heading"
            className="font-heading text-[28px] font-bold leading-[1.25] tracking-[-0.015em] text-[#111111]"
          >
            Lima langkah sampai praktikum
          </h2>
          <p className="mt-4 max-w-[640px] text-base text-[#555555]">
            Ikuti urutan berikut sebelum jadwal dimulai agar kamu bisa meminjam alat dan langsung masuk ke ruang praktikum.
          </p>

          <ol className="relative mt-12 grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-6">
            {/* Connecting red circuit line */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-[15px] top-4 z-0 w-0.5 bg-[#B91C1C] lg:bottom-auto lg:left-4 lg:right-4 lg:top-[15px] lg:h-0.5 lg:w-auto"
            />

            {DEFAULT_FLOW_STEPS.map((item) => (
              <li
                key={item.step}
                className="relative z-10 grid grid-cols-[32px_1fr] items-start gap-4 lg:grid-cols-1 lg:gap-6"
              >
                <div
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#B91C1C] text-sm font-bold text-white"
                >
                  {item.step}
                </div>
                <div>
                  <h3 className="mb-2 font-heading text-[20px] font-bold leading-[1.3] text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-[1.6] text-[#555555]">
                    {item.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CIRCUIT SPLIT 3 */}
      <CircuitSplit
        topBg="bg-white"
        bottomBg="bg-[#F6F6F7]"
        pathD="M 0 18 H 200 V 7 H 560 V 29 H 900 V 18 H 1200"
        nodes={[
          { cx: 200, cy: 7, active: true },
          { cx: 560, cy: 29 },
          { cx: 900, cy: 18 },
        ]}
      />

      {/* ====================================================================
          SECTION 4: INTRODUCTION VIDEO / SAFETY INDUCTION (#F6F6F7)
          ==================================================================== */}
      <section
        id="safety-induction"
        className="bg-[#F6F6F7] py-16 md:py-20"
        aria-labelledby="induction-heading"
      >
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <p className="mb-4 inline-flex items-center gap-2 text-sm font-bold text-[#B91C1C]">
            <span className="inline-block h-0.5 w-6 bg-[#B91C1C]" aria-hidden="true" />
            Introduction Video
          </p>
          <h2
            id="induction-heading"
            className="font-heading text-[28px] font-bold leading-[1.25] tracking-[-0.015em] text-[#111111]"
          >
            Safety Induction
          </h2>
          <p className="mt-4 max-w-[640px] text-base text-[#555555]">
            Tonton video pengenalan keselamatan ini sebelum mengerjakan pre-test. Seluruh pertanyaan dasar K3 merujuk pada prosedur di dalam tayangan ini.
          </p>

          <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[1.35fr_1fr]">
            {/* Left: 16:9 Embedded Video Player + Takarir Toggle */}
            <div className="flex flex-col justify-between rounded-lg border border-[#E5E5E5] bg-white p-4">
              <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-[#111111]">
                <iframe
                  src={introVideoUrl}
                  title={introVideoTitle}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
                {showCc && (
                  <div
                    aria-live="polite"
                    className="absolute bottom-3 left-3 right-3 rounded-lg bg-[#111111]/90 px-4 py-2 text-center text-xs text-white"
                  >
                    Sebelum menyentuh panel atau merangkai kabel, pastikan sumber tegangan utama pada posisi OFF dan kenakan APD lengkap.
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setShowCc((prev) => !prev)}
                  aria-pressed={showCc}
                  className={cn(
                    "inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-4 text-sm font-bold transition-colors",
                    showCc
                      ? "border-[#111111] bg-[#111111] text-white"
                      : "border-[#E5E5E5] bg-white text-[#111111] hover:border-[#111111]"
                  )}
                >
                  <Captions className="h-4 w-4" aria-hidden="true" />
                  <span>Takarir (CC)</span>
                </button>

                <Link
                  href="/video-safety"
                  className="inline-flex min-h-[40px] items-center gap-2 text-sm font-bold text-[#B91C1C] hover:text-[#991B1B]"
                >
                  <PlayCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Lihat Semua Video Safety</span>
                </Link>
              </div>
            </div>

            {/* Right: 4 Topics */}
            <div className="flex flex-col justify-between rounded-lg border border-[#E5E5E5] bg-white p-6">
              <h3 className="mb-4 font-heading text-[20px] font-bold text-[#111111]">
                Isi materi video
              </h3>
              <ul className="flex flex-1 flex-col justify-between border-t border-[#E5E5E5]">
                {INDUCTION_TOPICS.map((topic, idx) => {
                  const Icon = topic.icon;
                  return (
                    <li
                      key={idx}
                      className="flex items-start justify-between gap-4 border-b border-[#E5E5E5] py-4 text-base text-[#111111] last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-start gap-4">
                        <Icon
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C]"
                          aria-hidden="true"
                        />
                        <span className="text-[15px] leading-snug">
                          {topic.text}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-sm font-medium text-[#555555]">
                        {topic.time}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CIRCUIT SPLIT 4 */}
      <CircuitSplit
        topBg="bg-[#F6F6F7]"
        bottomBg="bg-white"
        pathD="M 0 18 H 280 V 29 H 620 V 7 H 960 V 18 H 1200"
        nodes={[
          { cx: 280, cy: 29 },
          { cx: 620, cy: 7, active: true },
          { cx: 960, cy: 18 },
        ]}
        reverse
      />

      {/* ====================================================================
          SECTION 5: FAQ (#FFFFFF) — Accordion Aksesibel
          ==================================================================== */}
      <section
        id="faq"
        className="bg-white py-16 md:py-20"
        aria-labelledby="faq-heading"
      >
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <p className="mb-4 inline-flex items-center gap-2 text-sm font-bold text-[#B91C1C]">
            <span className="inline-block h-0.5 w-6 bg-[#B91C1C]" aria-hidden="true" />
            FAQ
          </p>
          <h2
            id="faq-heading"
            className="font-heading text-[28px] font-bold leading-[1.25] tracking-[-0.015em] text-[#111111]"
          >
            Pertanyaan yang sering diajukan
          </h2>

          <div className="mt-8 flex max-w-[800px] flex-col gap-4">
            {faqs.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-lg border border-[#E5E5E5] bg-white"
                >
                  <h3>
                    <button
                      type="button"
                      id={`faq-btn-${item.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-4 p-6 text-left text-base font-bold text-[#111111] transition-colors hover:bg-[#F6F6F7]"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "h-5 w-5 shrink-0 text-[#555555] transition-transform",
                          isOpen && "rotate-180 text-[#B91C1C]"
                        )}
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      role="region"
                      aria-labelledby={`faq-btn-${item.id}`}
                      className="border-t border-[#E5E5E5] px-6 pb-6 pt-4 text-base text-[#555555]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
