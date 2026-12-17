import { LoaderCircle } from "lucide-react";

export default function Loader() {
  return (
    <div
      className="flex min-h-80 flex-col items-center justify-center gap-4 px-5 py-10"
      role="status"
      aria-live="polite"
      aria-label="Loading movies"
    >
      <LoaderCircle
        size={42}
        strokeWidth={1.5}
        className="animate-spin text-amber-400"
        aria-hidden="true"
      />

      <div className="text-center">
        <p className="text-sm font-medium text-white">Finding movies...</p>

        <p className="mt-1 text-xs text-slate-500">
          Searching the movie database
        </p>
      </div>
    </div>
  );
}
