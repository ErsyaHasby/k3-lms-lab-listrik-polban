import { HelpCircle } from "lucide-react";
import { getSession } from "@/lib/auth";
import { getFaqs } from "@/lib/public-data";
import { PublicNavbar } from "@/components/PublicNavbar";
import { PublicFooter } from "@/components/PublicFooter";
import { ContactHelpForm } from "@/components/ContactHelpForm";

export const dynamic = "force-dynamic";

export default async function PusatBantuanPage() {
  const session = await getSession();
  const faqs = await getFaqs();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <PublicNavbar
        isAuthenticated={Boolean(session)}
        userName={session?.name ?? null}
        userEmail={session?.email ?? null}
        userRole={session?.role ?? null}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="border-b border-slate-200 pb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-red-600">
            Pusat Bantuan K3 LMS
          </p>
          <h1 className="mt-1 font-heading text-2xl font-bold text-slate-900 sm:text-3xl">
            Pertanyaan Umum &amp; Layanan Bantuan
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Temukan jawaban seputar Pre-Test K3, penerbitan Access Card, pengisian
            Logbook, atau kirimkan pertanyaan langsung ke tim pengelola lab.
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            {faqs.length > 0 ? (
              faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <span className="inline-block rounded bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700">
                    {faq.category}
                  </span>
                  <h2 className="mt-2 font-heading text-base font-bold text-slate-900">
                    {faq.question}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {faq.answer}
                  </p>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
                <HelpCircle className="mx-auto h-10 w-10 text-red-600" />
                <p className="mt-3 text-sm text-slate-600">
                  Daftar FAQ belum tersedia.
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <ContactHelpForm />
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
