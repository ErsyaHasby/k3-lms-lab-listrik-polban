"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export function ContactHelpForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal mengirim pesan.");
      } else {
        setSuccess(true);
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      }
    } catch {
      setError("Terjadi gangguan koneksi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h2 className="font-heading text-lg font-bold text-slate-900">
        Hubungi Admin / Teknisi Lab
      </h2>
      <p className="mt-1 text-xs text-slate-500">
        Sampaikan kendala akun, jadwal praktikum, atau pelaporan kondisi alat K3.
      </p>

      {success && (
        <div
          role="status"
          className="mt-4 flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-3 text-xs font-medium text-green-800"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          Pesan Anda berhasil dikirim ke pengelola laboratorium.
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700"
        >
          {error}
        </div>
      )}

      <div className="mt-4 space-y-3.5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold text-slate-700"
          >
            Nama Lengkap
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Andi Pratama"
            className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm text-slate-900 focus:border-red-500 focus:ring-2 focus:ring-red-100"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold text-slate-700"
          >
            Email Polban
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@polban.ac.id"
            className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm text-slate-900 focus:border-red-500 focus:ring-2 focus:ring-red-100"
          />
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs font-semibold text-slate-700"
          >
            Subjek
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Kendala Pre-Test / Jadwal Lab"
            className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm text-slate-900 focus:border-red-500 focus:ring-2 focus:ring-red-100"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-semibold text-slate-700"
          >
            Detail Pertanyaan
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Jelaskan kendala yang dialami..."
            className="mt-1 w-full rounded-xl border border-slate-200 p-3.5 text-sm text-slate-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {submitting ? "Mengirim..." : "Kirim Pesan Bantuan"}
        </button>
      </div>
    </form>
  );
}
