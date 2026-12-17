export default function Logo() {
  return (
    <div className="flex shrink-0 items-center">
      <div className="flex items-center gap-3">
        {/* Brand mark */}
        <span
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200/20 bg-linear-to-br from-amber-300 via-amber-400 to-orange-500 text-xl shadow-lg shadow-amber-500/20"
          aria-hidden="true"
        >
          🍿
        </span>

        {/* Brand name */}
        <div className="leading-none">
          <h1 className="text-xl font-extrabold tracking-tight text-white">
            Moviz
          </h1>

          <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-slate-500">
            Movie Explorer
          </p>
        </div>
      </div>
    </div>
  );
}
