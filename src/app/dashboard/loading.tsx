export default function DashboardLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="h-72 w-full shrink-0 animate-pulse rounded-2xl border border-slate-200 bg-white lg:w-64" />
        <div className="flex-1 space-y-5">
          <div className="h-20 animate-pulse rounded-2xl border border-slate-200 bg-white" />
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="h-24 animate-pulse rounded-2xl border border-slate-200 bg-white" />
            <div className="h-24 animate-pulse rounded-2xl border border-slate-200 bg-white" />
            <div className="h-24 animate-pulse rounded-2xl border border-slate-200 bg-white" />
          </div>
          <div className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white" />
        </div>
      </div>
    </div>
  );
}
