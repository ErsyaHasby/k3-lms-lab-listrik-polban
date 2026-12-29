export default function GlobalLoading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 px-4">
      <div className="h-8 w-8 animate-spin rounded-full border-[3px] border-slate-200 border-t-red-600" />
      <p className="text-xs font-medium text-slate-500">Memuat halaman...</p>
    </div>
  );
}
