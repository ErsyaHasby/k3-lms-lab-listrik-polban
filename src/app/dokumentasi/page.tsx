import { FileText, Download } from "lucide-react";
import { getSession } from "@/lib/auth";
import { getGuidelines } from "@/lib/public-data";
import { PublicNavbar } from "@/components/PublicNavbar";
import { PublicFooter } from "@/components/PublicFooter";

export const dynamic = "force-dynamic";

export default async function DokumentasiPage() {
  const session = await getSession();
  const guidelines = await getGuidelines();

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
            Dokumentasi &amp; Standar Operasional
          </p>
          <h1 className="mt-1 font-heading text-2xl font-bold text-slate-900 sm:text-3xl">
            SOP &amp; Pedoman K3 Laboratorium
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Kumpulan dokumen standar keselamatan, prosedur Work Permit, serta
            format Logbook Laboratorium Teknik Elektro Polban.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {guidelines.length > 0 ? (
            guidelines.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <span className="inline-flex rounded-md bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">
                    {doc.category}
                  </span>
                  <h2 className="mt-3 font-heading text-base font-bold text-slate-900">
                    {doc.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {doc.description}
                  </p>
                </div>

                {doc.fileUrl && (
                  <a
                    href={doc.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 text-xs font-semibold text-slate-800 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                  >
                    <Download className="h-4 w-4 text-red-600" />
                    Unduh Dokumen
                  </a>
                )}
              </div>
            ))
          ) : (
            <div className="col-span-3 rounded-2xl border border-slate-200 bg-white p-8 text-center">
              <FileText className="mx-auto h-10 w-10 text-red-600" />
              <p className="mt-3 text-sm text-slate-600">
                Dokumen SOP belum tersedia.
              </p>
            </div>
          )}
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
