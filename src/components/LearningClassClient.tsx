"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, ExternalLink, Plus, Trash2 } from "lucide-react";

interface MaterialItem {
  id: string;
  title: string;
  description: string | null;
  type: "PDF" | "VIDEO" | "SLIDE" | "LINK";
  fileUrl: string;
  practicumTitle: string | null;
  lecturerName: string | null;
}

interface LearningClassClientProps {
  canManage: boolean;
  materials: MaterialItem[];
  practicums: { id: string; title: string }[];
}

export function LearningClassClient({
  canManage,
  materials,
  practicums,
}: LearningClassClientProps) {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<"PDF" | "VIDEO" | "SLIDE" | "LINK">("PDF");
  const [fileUrl, setFileUrl] = useState("");
  const [practicumId, setPracticumId] = useState(practicums[0]?.id || "");
  const [saving, setSaving] = useState(false);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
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
      if (res.ok) {
        setTitle("");
        setDescription("");
        setFileUrl("");
        setShowForm(false);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    await fetch(`/api/materials?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-lg font-bold text-slate-900">
            Materi & Modul Kelas Pembelajaran
          </h2>
          <p className="text-xs text-slate-500">
            Akses slide, modul PDF, dan referensi K3 dari dosen pengampu.
          </p>
        </div>

        {canManage && (
          <button
            type="button"
            onClick={() => setShowForm(!showForm)}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-red-600 px-4 text-xs font-semibold text-white hover:bg-red-700"
          >
            <Plus className="h-4 w-4" />
            Tambah Materi
          </button>
        )}
      </div>

      {canManage && showForm && (
        <form
          onSubmit={handleAdd}
          className="rounded-2xl border border-red-200 bg-white p-5 shadow-sm"
        >
          <h3 className="font-heading text-sm font-bold text-slate-900">
            Unggah Tautan / Materi Baru
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Judul Materi
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Modul 02: Proteksi Motor 3 Fasa"
                className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Tipe Materi
              </label>
              <select
                value={type}
                onChange={(e) =>
                  setType(e.target.value as "PDF" | "VIDEO" | "SLIDE" | "LINK")
                }
                className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm"
              >
                <option value="PDF">Dokumen PDF</option>
                <option value="SLIDE">Slide Presentasi</option>
                <option value="VIDEO">Video Pembelajaran</option>
                <option value="LINK">Tautan Eksternal</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Terkait Praktikum
              </label>
              <select
                value={practicumId}
                onChange={(e) => setPracticumId(e.target.value)}
                className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm"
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
              <label className="block text-xs font-semibold text-slate-700">
                URL Materi / File
              </label>
              <input
                type="text"
                required
                value={fileUrl}
                onChange={(e) => setFileUrl(e.target.value)}
                placeholder="https://... atau /LOGBOOK_TEMPLATE_PDF.pdf"
                className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-xs font-semibold text-slate-700">
              Deskripsi Singkat
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 p-3 text-sm"
            />
          </div>

          <div className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="min-h-[40px] rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-700"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="min-h-[40px] rounded-xl bg-red-600 px-5 text-xs font-semibold text-white hover:bg-red-700"
            >
              {saving ? "Menyimpan..." : "Publikasikan"}
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {materials.map((m) => (
          <div
            key={m.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-red-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-red-700">
                  {m.type}
                </span>
                {canManage && (
                  <button
                    type="button"
                    onClick={() => handleDelete(m.id)}
                    aria-label="Hapus materi"
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
              <h3 className="mt-3 font-heading text-base font-bold text-slate-900">
                {m.title}
              </h3>
              {m.practicumTitle && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {m.practicumTitle}
                </p>
              )}
              {m.description && (
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {m.description}
                </p>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
              <span className="text-[11px] text-slate-500">
                Oleh: {m.lecturerName || "Tim K3 Lab"}
              </span>
              <a
                href={m.fileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-800 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
              >
                Buka Materi
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ))}
        {materials.length === 0 && (
          <div className="col-span-2 rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <BookOpen className="mx-auto h-10 w-10 text-red-600" />
            <p className="mt-3 text-sm text-slate-600">
              Belum ada materi pembelajaran yang dipublikasikan.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
