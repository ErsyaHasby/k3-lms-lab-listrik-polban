"use client";

import { useMemo, useState } from "react";
import { Clock, PlayCircle, Search } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SafetyVideoItem {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  durationLabel: string;
  category: string;
}

interface VideoSafetyClientProps {
  videos: SafetyVideoItem[];
}

const LAB_FILTERS = [
  { key: "PDML", label: "PDML" },
  { key: "SDTL", label: "SDTL" },
  { key: "Instalasi", label: "Instalasi" },
  { key: "PSTL", label: "PSTL" },
  { key: "OSTL", label: "OSTL" },
] as const;

function matchesLabFilter(video: SafetyVideoItem, labKey: string): boolean {
  const haystack = `${video.category} ${video.title} ${video.description}`.toLowerCase();
  return haystack.includes(labKey.toLowerCase());
}

export function VideoSafetyClient({ videos }: VideoSafetyClientProps) {
  const [search, setSearch] = useState("");
  const [activeLab, setActiveLab] = useState<string>("ALL");

  const filteredVideos = useMemo(() => {
    const q = search.trim().toLowerCase();
    return videos.filter((video) => {
      const matchLab =
        activeLab === "ALL" || matchesLabFilter(video, activeLab);
      const matchQuery =
        !q ||
        video.title.toLowerCase().includes(q) ||
        video.description.toLowerCase().includes(q) ||
        video.category.toLowerCase().includes(q);
      return matchLab && matchQuery;
    });
  }, [videos, search, activeLab]);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        {/* Top Row: Title + Search */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <h2 className="font-heading text-xl font-bold text-slate-900">
            Video Safety
          </h2>

          <div className="relative w-full sm:w-64">
            <label htmlFor="video-safety-search" className="sr-only">
              Cari video safety
            </label>
            <input
              id="video-safety-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari video"
              className="h-11 w-full rounded-full border border-slate-200 bg-slate-50 pl-4 pr-10 text-sm text-slate-900"
            />
            <Search
              className="pointer-events-none absolute right-3.5 top-3.5 h-4 w-4 text-slate-500"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Lab Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter Laboratorium"
          className="mt-4 flex flex-wrap gap-1 border-b border-slate-200"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeLab === "ALL"}
            onClick={() => setActiveLab("ALL")}
            className={cn(
              "min-h-[44px] border-b-2 px-3 text-xs font-semibold transition-colors",
              activeLab === "ALL"
                ? "border-red-600 text-red-700"
                : "border-transparent text-slate-600 hover:text-slate-900"
            )}
          >
            Semua Lab
          </button>
          {LAB_FILTERS.map((lab) => (
            <button
              key={lab.key}
              type="button"
              role="tab"
              aria-selected={activeLab === lab.key}
              onClick={() => setActiveLab(lab.key)}
              className={cn(
                "min-h-[44px] border-b-2 px-3 text-xs font-semibold transition-colors",
                activeLab === lab.key
                  ? "border-red-600 text-red-700"
                  : "border-transparent text-slate-600 hover:text-slate-900"
              )}
            >
              {lab.label}
            </button>
          ))}
        </div>

        {/* Video Grid */}
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {filteredVideos.length > 0 ? (
            filteredVideos.map((video) => (
              <article
                key={video.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/40 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="aspect-video w-full bg-slate-900">
                  <iframe
                    src={video.videoUrl}
                    title={video.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="bg-white p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">
                      {video.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-500">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {video.durationLabel}
                    </span>
                  </div>
                  <h3 className="mt-3 font-heading text-base font-bold text-slate-900">
                    {video.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {video.description}
                  </p>
                </div>
              </article>
            ))
          ) : (
            <div className="col-span-2 rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 p-8 text-center">
              <PlayCircle
                className="mx-auto h-10 w-10 text-red-600"
                aria-hidden="true"
              />
              <p className="mt-3 text-sm font-medium text-slate-700">
                Belum ada video safety untuk lab atau pencarian ini.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
