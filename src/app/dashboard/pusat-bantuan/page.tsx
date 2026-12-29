import { redirect } from "next/navigation";
import { HelpCircle } from "lucide-react";
import { getSession } from "@/lib/auth";
import { getFaqs } from "@/lib/public-data";
import { LmsShell } from "@/components/LmsShell";
import { ContactHelpForm } from "@/components/ContactHelpForm";

export const dynamic = "force-dynamic";

export default async function DashboardPusatBantuanPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const faqs = await getFaqs();

  return (
    <LmsShell
      user={session}
      title="Pusat Bantuan K3 LMS"
      subtitle="Pertanyaan umum seputar Pre-Test, Access Card, Logbook, dan layanan bantuan"
    >
      <div className="grid gap-6 lg:grid-cols-12">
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
                <h2 className="mt-2 font-heading text-sm font-bold text-slate-900">
                  {faq.question}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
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
    </LmsShell>
  );
}
