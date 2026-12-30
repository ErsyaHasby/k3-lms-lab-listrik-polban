"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  Circle,
  Download,
  ExternalLink,
  FileText,
  MonitorPlay,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface MaterialItem {
  id: string;
  title: string;
  description: string | null;
  type: "PDF" | "VIDEO" | "SLIDE" | "LINK";
  fileUrl: string;
  practicumId: string | null;
  practicumTitle: string | null;
  lecturerName: string | null;
}

interface PracticumCourse {
  id: string;
  code: string;
  title: string;
  courseTitle: string;
  labId: string;
  labName: string;
  labImageUrl: string | null;
}

interface CourseGroup {
  id: string;
  practicumId: string | null;
  title: string;
  subtitle: string;
  category: string;
  imageUrl: string;
  lecturerName: string;
  lecturerRole: string;
  materials: MaterialItem[];
}

interface LearningClassClientProps {
  canManage: boolean;
  materials: MaterialItem[];
  practicums: PracticumCourse[];
}

const PROGRESS_STORAGE_KEY = "k3_lms_completed_materials";

const LECTURER_PROFILES = [
  {
    key: "bhara",
    name: "Bhara, S.T., M.T.",
    role: "Dosen Teknik Elektro Polban",
    photo: "/images/profiles/bhara.jpeg",
  },
  {
    key: "toto",
    name: "Toto, S.T., M.T.",
    role: "Dosen Teknik Elektro Polban",
    photo: "/images/profiles/toto.jpeg",
  },
  {
    key: "yudi",
    name: "Yudi, S.T., M.T.",
    role: "Dosen Teknik Elektro Polban",
    photo: "/images/profiles/yudi.jpeg",
  },
] as const;

const MATA_KULIAH_CATALOG = [
  {
    id: "mk-rangkaian-listrik",
    title: "Rangkaian Listrik",
    keywords: ["rangkaian"],
    lecturerIndex: 0,
  },
  {
    id: "mk-pengukuran-listrik",
    title: "Pengukuran Listrik",
    keywords: ["pengukuran", "alat ukur"],
    lecturerIndex: 1,
  },
  {
    id: "mk-gambar-teknik-cad",
    title: "Gambar Teknik/CAD",
    keywords: ["gambar", "cad"],
    lecturerIndex: 2,
  },
  {
    id: "mk-instalasi-listrik",
    title: "Instalasi Listrik Tegangan Rendah & Menengah",
    keywords: ["instalasi", "panel", "tegangan"],
    lecturerIndex: 0,
  },
  {
    id: "mk-mesin-listrik",
    title: "Mesin Listrik",
    keywords: ["mesin", "motor", "pengendalian daya"],
    lecturerIndex: 1,
  },
  {
    id: "mk-transformator",
    title: "Transformator",
    keywords: ["transformator", "trafo"],
    lecturerIndex: 2,
  },
  {
    id: "mk-sistem-distribusi",
    title: "Sistem Distribusi Tenaga Listrik",
    keywords: ["distribusi"],
    lecturerIndex: 0,
  },
  {
    id: "mk-elektronika-daya",
    title: "Elektronika Daya",
    keywords: ["elektronika"],
    lecturerIndex: 1,
  },
  {
    id: "mk-sistem-proteksi",
    title: "Sistem Proteksi",
    keywords: ["proteksi"],
    lecturerIndex: 2,
  },
] as const;

function getEmbedVideoUrl(url: string): { kind: "native" | "iframe"; src: string } {
  const trimmed = url.trim();
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed)) {
    return { kind: "native", src: trimmed };
  }
  try {
    const parsed = new URL(trimmed);
    if (
      parsed.hostname.includes("youtube.com") &&
      parsed.searchParams.get("v")
    ) {
      return {
        kind: "iframe",
        src: `https://www.youtube.com/embed/${parsed.searchParams.get("v")}`,
      };
    }
    if (parsed.hostname === "youtu.be" && parsed.pathname.length > 1) {
      return {
        kind: "iframe",
        src: `https://www.youtube.com/embed${parsed.pathname}`,
      };
    }
  } catch {
    // relative or non-URL string
  }
  return { kind: "iframe", src: trimmed };
}

function getTypeLabel(type: MaterialItem["type"]): string {
  switch (type) {
    case "VIDEO":
      return "Video Pembelajaran";
    case "PDF":
      return "File Bacaan (PDF)";
    case "SLIDE":
      return "Slide Bacaan";
    case "LINK":
      return "Tautan Bacaan";
  }
}

export function LearningClassClient({
  canManage,
  materials,
  practicums,
}: LearningClassClientProps) {
  const router = useRouter();

  // Catalog state
  const [courseSearch, setCourseSearch] = useState("");
  const [activeCourseFilter, setActiveCourseFilter] = useState("ALL");

  // Course player state
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [selectedMaterialId, setSelectedMaterialId] = useState<string | null>(null);
  const [materialSearch, setMaterialSearch] = useState("");
  const [openGroups, setOpenGroups] = useState<{ video: boolean; reading: boolean }>({
    video: true,
    reading: true,
  });
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  // Add material form state
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<"PDF" | "VIDEO" | "SLIDE" | "LINK">("VIDEO");
  const [fileUrl, setFileUrl] = useState("");
  const [practicumId, setPracticumId] = useState(practicums[0]?.id || "");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setCompletedIds(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  function toggleCompleted(materialId: string) {
    setCompletedIds((prev) => {
      const next = prev.includes(materialId)
        ? prev.filter((id) => id !== materialId)
        : [...prev, materialId];
      try {
        localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  // Build the 9 Mata Kuliah courses, pairing each photo 1-to-1 with its lecturer name
  const courses: CourseGroup[] = useMemo(() => {
    const matchedMaterialIds = new Set<string>();

    const built = MATA_KULIAH_CATALOG.map((mk) => {
      const lecturer = LECTURER_PROFILES[mk.lecturerIndex];
      const matchedPracticum = practicums.find((p) =>
        mk.keywords.some(
          (kw) =>
            p.courseTitle.toLowerCase().includes(kw) ||
            p.title.toLowerCase().includes(kw)
        )
      );

      const courseMaterials = materials.filter((m) => {
        const text = `${m.title} ${m.practicumTitle ?? ""} ${m.description ?? ""}`.toLowerCase();
        const matches =
          (matchedPracticum && m.practicumId === matchedPracticum.id) ||
          mk.keywords.some((kw) => text.includes(kw));
        if (matches) matchedMaterialIds.add(m.id);
        return matches;
      });

      return {
        id: mk.id,
        practicumId: matchedPracticum?.id ?? null,
        title: mk.title,
        subtitle: matchedPracticum?.courseTitle ?? mk.title,
        category: mk.title,
        imageUrl: lecturer.photo,
        lecturerName: lecturer.name,
        lecturerRole: lecturer.role,
        materials: courseMaterials,
      };
    });

    // Attach any remaining uncategorized materials to the first matching or general course
    const remaining = materials.filter((m) => !matchedMaterialIds.has(m.id));
    if (remaining.length > 0 && built.length > 0) {
      built[3].materials = [...built[3].materials, ...remaining];
    }

    return built;
  }, [practicums, materials]);

  const categories = useMemo(
    () => MATA_KULIAH_CATALOG.map((mk) => mk.title),
    []
  );

  const filteredCourses = useMemo(() => {
    const q = courseSearch.trim().toLowerCase();
    return courses.filter((c) => {
      const matchCat =
        activeCourseFilter === "ALL" || c.category === activeCourseFilter;
      const matchText =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.lecturerName.toLowerCase().includes(q);
      return matchCat && matchText;
    });
  }, [courses, courseSearch, activeCourseFilter]);

  const activeCourse = useMemo(
    () => courses.find((c) => c.id === selectedCourseId) ?? null,
    [courses, selectedCourseId]
  );

  const activeMaterial = useMemo(() => {
    if (!activeCourse || activeCourse.materials.length === 0) return null;
    return (
      activeCourse.materials.find((m) => m.id === selectedMaterialId) ??
      activeCourse.materials[0]
    );
  }, [activeCourse, selectedMaterialId]);

  function openCourse(course: CourseGroup) {
    setSelectedCourseId(course.id);
    setSelectedMaterialId(course.materials[0]?.id ?? null);
    setMaterialSearch("");
    if (course.practicumId) {
      setPracticumId(course.practicumId);
    }
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFormError(null);
    try {
      const res = await fetch("/api/materials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          type,
          fileUrl,
          practicumId: practicumId || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || "Gagal menyimpan materi.");
      } else {
        setTitle("");
        setDescription("");
        setFileUrl("");
        setShowForm(false);
        router.refresh();
      }
    } catch {
      setFormError("Terjadi gangguan koneksi ke server.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    await fetch(`/api/materials?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (selectedMaterialId === id) {
      setSelectedMaterialId(null);
    }
    router.refresh();
  }

  const addMaterialModal = canManage && showForm && (
    <form
      onSubmit={handleAdd}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 className="font-heading text-base font-bold text-slate-900">
          Tambah Materi Video / File Bacaan
        </h3>
        <button
          type="button"
          onClick={() => setShowForm(false)}
          className="min-h-[44px] rounded-lg px-3 text-xs font-semibold text-slate-600 hover:bg-slate-100"
        >
          Tutup
        </button>
      </div>

      {formError && (
        <div
          role="alert"
          className="mt-3 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700"
        >
          {formError}
        </div>
      )}

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="mat-title"
            className="block text-xs font-semibold text-slate-700"
          >
            Judul Materi
          </label>
          <input
            id="mat-title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Modul 02: Proteksi Motor 3 Fasa"
            className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm text-slate-900"
          />
        </div>

        <div>
          <label
            htmlFor="mat-type"
            className="block text-xs font-semibold text-slate-700"
          >
            Tipe Materi
          </label>
          <select
            id="mat-type"
            value={type}
            onChange={(e) =>
              setType(e.target.value as "PDF" | "VIDEO" | "SLIDE" | "LINK")
            }
            className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm text-slate-900"
          >
            <option value="VIDEO">Video Pembelajaran</option>
            <option value="PDF">File Bacaan (PDF)</option>
            <option value="SLIDE">Slide Presentasi</option>
            <option value="LINK">Tautan Bacaan Eksternal</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="mat-practicum"
            className="block text-xs font-semibold text-slate-700"
          >
            Terkait Praktikum
          </label>
          <select
            id="mat-practicum"
            value={practicumId}
            onChange={(e) => setPracticumId(e.target.value)}
            className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm text-slate-900"
          >
            <option value="">Umum</option>
            {practicums.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="mat-url"
            className="block text-xs font-semibold text-slate-700"
          >
            URL Video / File Bacaan
          </label>
          <input
            id="mat-url"
            type="text"
            required
            value={fileUrl}
            onChange={(e) => setFileUrl(e.target.value)}
            placeholder="https://youtube.com/... atau /images/SOP.pdf"
            className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm text-slate-900"
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="mat-desc"
          className="block text-xs font-semibold text-slate-700"
        >
          Deskripsi / Ringkasan Bacaan
        </label>
        <textarea
          id="mat-desc"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Ringkasan materi atau catatan penting untuk mahasiswa..."
          className="mt-1 w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-900"
        />
      </div>

      <div className="mt-4 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => setShowForm(false)}
          className="min-h-[44px] rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={saving}
          className="min-h-[44px] rounded-xl bg-red-600 px-5 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60"
        >
          {saving ? "Menyimpan..." : "Publikasikan"}
        </button>
      </div>
    </form>
  );

  // =========================================================================
  // VIEW 2: COURSE PLAYER & READING VIEW (Gradient Screenshot 2 Layout)
  // =========================================================================
  if (activeCourse) {
    const totalCount = activeCourse.materials.length;
    const doneCount = activeCourse.materials.filter((m) =>
      completedIds.includes(m.id)
    ).length;
    const progressPct =
      totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

    const q = materialSearch.trim().toLowerCase();
    const visibleMaterials = activeCourse.materials.filter(
      (m) =>
        !q ||
        m.title.toLowerCase().includes(q) ||
        (m.description?.toLowerCase().includes(q) ?? false)
    );
    const videoMaterials = visibleMaterials.filter((m) => m.type === "VIDEO");
    const readingMaterials = visibleMaterials.filter((m) => m.type !== "VIDEO");

    return (
      <div className="space-y-5">
        {/* Top Course Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <button
            type="button"
            onClick={() => setSelectedCourseId(null)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-4 text-xs font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-900"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Kembali
          </button>

          <h2 className="font-heading text-base font-bold text-slate-900 sm:text-lg">
            {activeCourse.title}
          </h2>

          <div className="flex items-center gap-2">
            {canManage && (
              <button
                type="button"
                onClick={() => setShowForm(!showForm)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-red-600 px-4 text-xs font-semibold text-white hover:bg-red-700"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Tambah Materi
              </button>
            )}
          </div>
        </div>

        {addMaterialModal}

        {/* 2-Column Player + Course Sidebar */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left: Main Video Player or Reading File Viewer */}
          <div className="space-y-4 lg:col-span-8">
            {activeMaterial ? (
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                {activeMaterial.type === "VIDEO" ? (
                  (() => {
                    const media = getEmbedVideoUrl(activeMaterial.fileUrl);
                    return (
                      <div className="aspect-video w-full bg-slate-950">
                        {media.kind === "native" ? (
                          <video
                            key={activeMaterial.id}
                            src={media.src}
                            controls
                            className="h-full w-full"
                          />
                        ) : (
                          <iframe
                            key={activeMaterial.id}
                            src={media.src}
                            title={activeMaterial.title}
                            className="h-full w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        )}
                      </div>
                    );
                  })()
                ) : activeMaterial.type === "PDF" ? (
                  <div className="border-b border-slate-200 bg-slate-100">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-2.5">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
                        <FileText className="h-4 w-4 text-red-600" aria-hidden="true" />
                        Pratinjau File Bacaan (PDF)
                      </span>
                      <div className="flex items-center gap-2">
                        <a
                          href={activeMaterial.fileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          Buka Penuh
                        </a>
                        <a
                          href={activeMaterial.fileUrl}
                          download
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-red-600 px-3 text-xs font-semibold text-white hover:bg-red-700"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          Unduh PDF
                        </a>
                      </div>
                    </div>
                    <iframe
                      key={activeMaterial.id}
                      src={activeMaterial.fileUrl}
                      title={activeMaterial.title}
                      className="h-[460px] w-full bg-white"
                    />
                  </div>
                ) : (
                  <div className="border-b border-slate-200 bg-slate-50 p-6">
                    <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-3">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                          <BookOpen className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="text-xs font-semibold text-red-600">
                            {getTypeLabel(activeMaterial.type)}
                          </span>
                          <p className="font-heading text-base font-bold text-slate-900">
                            {activeMaterial.title}
                          </p>
                        </div>
                      </div>
                      <a
                        href={activeMaterial.fileUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-red-600 px-4 text-xs font-semibold text-white hover:bg-red-700"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        Buka File Bacaan
                      </a>
                    </div>
                  </div>
                )}

                {/* Material Details below Player / Reader */}
                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-block rounded-md bg-red-50 px-2.5 py-0.5 text-[11px] font-semibold text-red-700">
                        {getTypeLabel(activeMaterial.type)}
                      </span>
                      <h3 className="mt-2 font-heading text-xl font-bold text-slate-900">
                        {activeMaterial.title}
                      </h3>
                      <div className="mt-3 flex items-center gap-3">
                        <img
                          src={activeCourse.imageUrl}
                          alt={activeCourse.lecturerName}
                          width={40}
                          height={40}
                          className="h-10 w-10 rounded-full border border-slate-200 object-cover object-top"
                        />
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {activeCourse.lecturerName}
                          </p>
                          <p className="text-xs text-slate-500">
                            {activeCourse.lecturerRole}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleCompleted(activeMaterial.id)}
                        className={cn(
                          "inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 text-xs font-semibold transition-colors",
                          completedIds.includes(activeMaterial.id)
                            ? "border-green-200 bg-green-50 text-green-700"
                            : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                        )}
                      >
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        {completedIds.includes(activeMaterial.id)
                          ? "Selesai Dipelajari"
                          : "Tandai Selesai"}
                      </button>

                      {canManage && (
                        <button
                          type="button"
                          onClick={() => handleDelete(activeMaterial.id)}
                          aria-label="Hapus materi ini"
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>

                  {activeMaterial.description && (
                    <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-600">
                      {activeMaterial.description}
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
                <BookOpen className="mx-auto h-10 w-10 text-red-600" aria-hidden="true" />
                <p className="mt-3 font-heading text-base font-bold text-slate-900">
                  Belum ada materi di kelas ini
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  {canManage
                    ? "Klik tombol Tambah Materi di atas untuk mengunggah video atau file bacaan."
                    : "Dosen pengampu belum mempublikasikan video atau file bacaan untuk mata kuliah ini."}
                </p>
              </div>
            )}
          </div>

          {/* Right: Progress + Search + Grouped Material Playlist */}
          <aside
            aria-label="Daftar Materi Kelas"
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:col-span-4"
          >
            <div>
              <h3 className="font-heading text-base font-bold text-slate-900">
                {activeCourse.title}
              </h3>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-red-600 transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="mt-1.5 flex items-center justify-between text-xs text-slate-600">
                <span>
                  {doneCount} dari {totalCount} Materi Selesai
                </span>
                <span className="font-mono font-bold text-slate-900">
                  {progressPct}%
                </span>
              </div>
            </div>

            <div className="relative mt-4">
              <label htmlFor="course-material-search" className="sr-only">
                Cari materi di kelas ini
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-500"
                aria-hidden="true"
              />
              <input
                id="course-material-search"
                type="search"
                value={materialSearch}
                onChange={(e) => setMaterialSearch(e.target.value)}
                placeholder="Cari materi..."
                className="h-11 w-full rounded-xl border border-slate-200 pl-9 pr-3 text-sm text-slate-900"
              />
            </div>

            <div className="mt-4 space-y-3">
              {/* Group 1: Video */}
              {videoMaterials.length > 0 && (
                <div className="overflow-hidden rounded-xl border border-slate-200">
                  <button
                    type="button"
                    aria-expanded={openGroups.video}
                    onClick={() =>
                      setOpenGroups((g) => ({ ...g, video: !g.video }))
                    }
                    className="flex min-h-[44px] w-full items-center justify-between bg-slate-50 px-3.5 py-2 text-left text-xs font-bold text-slate-900"
                  >
                    <span>Video Pembelajaran ({videoMaterials.length})</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "h-4 w-4 text-slate-600 transition-transform",
                        openGroups.video && "rotate-180"
                      )}
                    />
                  </button>
                  {openGroups.video && (
                    <ul className="divide-y divide-slate-100 bg-white">
                      {videoMaterials.map((item) => {
                        const isSelected = activeMaterial?.id === item.id;
                        const isDone = completedIds.includes(item.id);
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={() => setSelectedMaterialId(item.id)}
                              className={cn(
                                "flex min-h-[48px] w-full items-center justify-between gap-2.5 px-3.5 py-2.5 text-left text-xs transition-colors",
                                isSelected
                                  ? "bg-red-50 font-semibold text-red-700"
                                  : "text-slate-700 hover:bg-slate-50"
                              )}
                            >
                              <span className="flex min-w-0 items-center gap-2.5">
                                <MonitorPlay
                                  className="h-4 w-4 shrink-0"
                                  aria-hidden="true"
                                />
                                <span className="truncate">{item.title}</span>
                              </span>
                              {isDone ? (
                                <CheckCircle2
                                  className="h-4 w-4 shrink-0 text-green-600"
                                  aria-label="Selesai"
                                />
                              ) : (
                                <Circle
                                  className="h-4 w-4 shrink-0 text-slate-300"
                                  aria-hidden="true"
                                />
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              )}

              {/* Group 2: File Bacaan */}
              {readingMaterials.length > 0 && (
                <div className="overflow-hidden rounded-xl border border-slate-200">
                  <button
                    type="button"
                    aria-expanded={openGroups.reading}
                    onClick={() =>
                      setOpenGroups((g) => ({ ...g, reading: !g.reading }))
                    }
                    className="flex min-h-[44px] w-full items-center justify-between bg-slate-50 px-3.5 py-2 text-left text-xs font-bold text-slate-900"
                  >
                    <span>File Bacaan &amp; Referensi ({readingMaterials.length})</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "h-4 w-4 text-slate-600 transition-transform",
                        openGroups.reading && "rotate-180"
                      )}
                    />
                  </button>
                  {openGroups.reading && (
                    <ul className="divide-y divide-slate-100 bg-white">
                      {readingMaterials.map((item) => {
                        const isSelected = activeMaterial?.id === item.id;
                        const isDone = completedIds.includes(item.id);
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={() => setSelectedMaterialId(item.id)}
                              className={cn(
                                "flex min-h-[48px] w-full items-center justify-between gap-2.5 px-3.5 py-2.5 text-left text-xs transition-colors",
                                isSelected
                                  ? "bg-red-50 font-semibold text-red-700"
                                  : "text-slate-700 hover:bg-slate-50"
                              )}
                            >
                              <span className="flex min-w-0 items-center gap-2.5">
                                <FileText
                                  className="h-4 w-4 shrink-0"
                                  aria-hidden="true"
                                />
                                <span className="truncate">{item.title}</span>
                              </span>
                              {isDone ? (
                                <CheckCircle2
                                  className="h-4 w-4 shrink-0 text-green-600"
                                  aria-label="Selesai"
                                />
                              ) : (
                                <Circle
                                  className="h-4 w-4 shrink-0 text-slate-300"
                                  aria-hidden="true"
                                />
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              )}

              {visibleMaterials.length === 0 && activeCourse.materials.length > 0 && (
                <p className="py-4 text-center text-xs text-slate-600">
                  Tidak ada materi yang cocok dengan pencarian.
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 1: COURSE CATALOG GRID (Gradient Screenshot 1 Layout)
  // =========================================================================
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        {/* Top Row: Title + Search + Add */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <h2 className="font-heading text-xl font-bold text-slate-900">
            Kelas
          </h2>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:w-64 sm:flex-initial">
              <label htmlFor="catalog-search" className="sr-only">
                Cari kelas pembelajaran
              </label>
              <input
                id="catalog-search"
                type="search"
                value={courseSearch}
                onChange={(e) => setCourseSearch(e.target.value)}
                placeholder="Cari kelas"
                className="h-11 w-full rounded-full border border-slate-200 bg-slate-50 pl-4 pr-10 text-sm text-slate-900"
              />
              <Search
                className="pointer-events-none absolute right-3.5 top-3.5 h-4 w-4 text-slate-500"
                aria-hidden="true"
              />
            </div>

            {canManage && (
              <button
                type="button"
                onClick={() => setShowForm(!showForm)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-red-600 px-4 text-xs font-semibold text-white hover:bg-red-700"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Tambah Materi
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs (Mata Kuliah) */}
        <div
          role="tablist"
          aria-label="Filter Mata Kuliah"
          className="mt-4 flex flex-wrap gap-1 border-b border-slate-200"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCourseFilter === "ALL"}
            onClick={() => setActiveCourseFilter("ALL")}
            className={cn(
              "min-h-[44px] border-b-2 px-3 text-xs font-semibold transition-colors",
              activeCourseFilter === "ALL"
                ? "border-red-600 text-red-700"
                : "border-transparent text-slate-600 hover:text-slate-900"
            )}
          >
            Semua Mata Kuliah
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCourseFilter === cat}
              onClick={() => setActiveCourseFilter(cat)}
              className={cn(
                "min-h-[44px] border-b-2 px-3 text-xs font-semibold transition-colors",
                activeCourseFilter === cat
                  ? "border-red-600 text-red-700"
                  : "border-transparent text-slate-600 hover:text-slate-900"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {addMaterialModal}

      {/* Course Cards Grid (Portrait lecturer cards with hover blur + Masuk Kelas button) */}
      {filteredCourses.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredCourses.map((course) => {
            const hasVideo = course.materials.some((m) => m.type === "VIDEO");
            const hasReading = course.materials.some((m) => m.type !== "VIDEO");
            const formatTag =
              hasVideo && hasReading
                ? "Video & Bacaan"
                : hasVideo
                  ? "Video"
                  : hasReading
                    ? "File Bacaan"
                    : "Belum Ada Materi";

            return (
              <div
                key={course.id}
                className="group relative flex aspect-[3/4] w-full flex-col justify-end overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-red-400 hover:shadow-md"
              >
                <img
                  src={course.imageUrl}
                  alt={course.lecturerName}
                  width={360}
                  height={480}
                  className="absolute inset-0 h-full w-full object-cover object-top transition-all duration-300 group-hover:scale-105 group-hover:blur-[2px]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-slate-950/15"
                />

                <span className="absolute right-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-bold text-slate-900">
                  {formatTag}
                </span>

                <div className="relative z-10 p-4">
                  <p className="text-[11px] font-medium text-slate-200">
                    {course.materials.length} Materi
                  </p>
                  <h3 className="mt-1 font-heading text-base font-bold leading-snug text-white">
                    {course.title}
                  </h3>
                  <p className="mt-1 truncate text-xs text-slate-200">
                    {course.lecturerName}
                  </p>

                  <button
                    type="button"
                    onClick={() => openCourse(course)}
                    className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-red-600 px-4 text-xs font-semibold text-white shadow-sm transition-all hover:bg-red-700 lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100"
                  >
                    Masuk Kelas
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <BookOpen className="mx-auto h-10 w-10 text-red-600" aria-hidden="true" />
          <p className="mt-3 text-sm font-medium text-slate-700">
            Tidak ada kelas yang cocok dengan filter atau pencarian Anda.
          </p>
        </div>
      )}
    </div>
  );
}
