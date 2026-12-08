export default function StudyLoading() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-6 sm:py-8 space-y-6 animate-pulse">
      {/* Top Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-slate-200" />
          <div className="space-y-1.5">
            <div className="h-3 w-36 bg-violet-100 rounded" />
            <div className="h-4 w-56 bg-slate-200 rounded" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-8 w-36 bg-violet-100 rounded-xl" />
          <div className="h-8 w-20 bg-slate-100 rounded-xl" />
          <div className="h-8 w-16 bg-amber-100 rounded-xl" />
        </div>
      </div>

      {/* Progress & Pills */}
      <div className="space-y-2.5">
        <div className="flex justify-between">
          <div className="h-3 w-32 bg-slate-200 rounded" />
          <div className="h-3 w-24 bg-slate-200 rounded" />
        </div>
        <div className="h-2 w-full bg-slate-200 rounded-full" />
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-8 w-28 bg-slate-200 rounded-xl" />
          ))}
        </div>
      </div>

      {/* Main Classroom Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
        <div className="space-y-2 border-b border-slate-100 pb-4">
          <div className="h-4 w-28 bg-violet-100 rounded" />
          <div className="h-6 w-3/4 bg-slate-200 rounded" />
        </div>
        <div className="space-y-3">
          <div className="h-20 w-full bg-slate-100 rounded-2xl" />
          <div className="h-20 w-full bg-slate-100 rounded-2xl" />
        </div>
        <div className="h-44 w-full bg-slate-50 border border-slate-200 rounded-2xl" />
      </div>
    </div>
  );
}
