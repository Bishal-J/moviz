import type { Movie } from "../types/movies";

interface NumResultsProps {
  movies: Movie[];
}

export default function NumResults({ movies }: NumResultsProps) {
  const count = movies.length;

  return (
    <div className="flex shrink-0 items-center justify-center gap-2 text-sm">
      <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/50" />

      <p className="text-slate-400">
        <span className="font-semibold text-white">{count}</span>{" "}
        {count === 1 ? "movie" : "movies"} found
      </p>
    </div>
  );
}
