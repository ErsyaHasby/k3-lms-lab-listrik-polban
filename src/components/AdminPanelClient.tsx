"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarPlus, Trash2 } from "lucide-react";
import { formatShortDateId } from "@/lib/utils";

interface AdminPanelClientProps {
  schedules: {
    id: string;
    title: string;
    labName: string;
    practicumTitle: string;
    scheduleDate: string;
    startTime: string;
    endTime: string;
    kelas: string | null;
  }[];
  labs: { id: string; name: string }[];
  practicums: { id: string; title: string }[];
  users: {
    id: string;
    name: string;
    email: string;
    nimNip: string;
    role: string;
    kelas: string | null;
  }[];
}

export function AdminPanelClient({
  schedules,
  labs,
  practicums,
  users,
}: AdminPanelClientProps) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [practicumId, setPracticumId] = useState(practicums[0]?.id || "");
  const [labId, setLabId] = useState(labs[0]?.id || "");
  const [scheduleDate, setScheduleDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [startTime, setStartTime] = useState("08:00");
  const [endTime, setEndTime] = useState("11:30");
  const [kelas, setKelas] = useState("2A-TLI");
  const [saving, setSaving] = useState(false);

  async function handleCreateSchedule(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/schedules", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          practicumId,
          labId,
          scheduleDate,
          startTime,
          endTime,
          kelas,
        }),
      });
      if (res.ok) {
        setTitle("");
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteSchedule(id: string) {
    await fetch(`/api/admin/schedules?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      {/* Add Schedule Form */}
      <form
        onSubmit={handleCreateSchedule}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <CalendarPlus className="h-5 w-5 text-red-600" />
          <h2 className="font-heading text-base font-bold text-slate-900">
            Tambah Jadwal Praktikum (Kalender Akademik)
          </h2>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Judul Jadwal
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Praktikum Motor 3 Fasa"
              className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Praktikum
            </label>
            <select
              value={practicumId}
              onChange={(e) => setPracticumId(e.target.value)}
              className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm"
            >
              {practicums.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Laboratorium
            </label>
            <select
              value={labId}
              onChange={(e) => setLabId(e.target.value)}
              className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm"
            >
              {labs.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Tanggal
            </label>
            <input
              type="date"
              required
              value={scheduleDate}
              onChange={(e) => setScheduleDate(e.target.value)}
              className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Mulai
              </label>
              <input
                type="time"
                required
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Selesai
              </label>
              <input
                type="time"
                required
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Kelas
            </label>
            <input
              type="text"
              value={kelas}
              onChange={(e) => setKelas(e.target.value)}
              className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm"
            />
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="min-h-[42px] rounded-xl bg-red-600 px-5 text-xs font-semibold text-white hover:bg-red-700"
          >
            {saving ? "Menambahkan..." : "Simpan Jadwal"}
          </button>
        </div>
      </form>

      {/* Schedule List */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-heading text-base font-bold text-slate-900">
          Daftar Jadwal Praktikum Terdaftar
        </h2>
        <div className="mt-4 divide-y divide-slate-100">
          {schedules.map((s) => (
            <div
              key={s.id}
              className="flex items-center justify-between gap-4 py-3 text-xs"
            >
              <div>
                <p className="font-semibold text-slate-900">{s.title}</p>
                <p className="text-slate-500">
                  {s.labName} · {formatShortDateId(s.scheduleDate)} · {s.startTime}-
                  {s.endTime} · Kelas {s.kelas || "-"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleDeleteSchedule(s.id)}
                className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Users Overview */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-heading text-base font-bold text-slate-900">
          Pengguna Terdaftar ({users.length})
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-100 bg-slate-50 text-[11px] font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">NIM / NIP</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Peran</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="px-4 py-3 font-semibold text-slate-900">{u.name}</td>
                  <td className="px-4 py-3 font-mono text-slate-600">{u.nimNip}</td>
                  <td className="px-4 py-3 text-slate-600">{u.email}</td>
                  <td className="px-4 py-3">
                    <span className="rounded bg-red-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-red-700">
                      {u.role}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
