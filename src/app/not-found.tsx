import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
      <p className="font-mono text-sm font-bold text-red-600">404</p>
      <h1 className="mt-2 font-heading text-2xl font-bold text-slate-900">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-600">
        Halaman yang Anda cari tidak tersedia atau telah dipindahkan.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-[42px] items-center rounded-lg bg-red-600 px-5 text-sm font-semibold text-white hover:bg-red-700"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}
