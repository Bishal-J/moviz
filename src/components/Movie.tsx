import { ArrowRight, CalendarDays, Film } from "lucide-react";
import type { Movie } from "../types/movies";

interface MovieProps {
  movie: Movie;
  onSelectMovie: (id: string) => void;
}

export default function Movie({ movie, onSelectMovie }: MovieProps) {
  const hasPoster = movie.Poster && movie.Poster !== "N/A";

  return (
    <li>
      <button
        type="button"
        className="group flex w-full items-center gap-4 rounded-xl border border-transparent p-3 text-left transition-all duration-200 hover:border-white/10 hover:bg-white/6 hover:shadow-lg hover:shadow-black/10 focus:border-amber-400/30 focus:bg-white/6 focus:outline-none focus:ring-2 focus:ring-amber-400/20"
        onClick={() => onSelectMovie(movie.imdbID)}
      >
        {/* Poster */}
        <div className="relative h-24 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-800 shadow-md">
          {hasPoster ? (
            <img
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              src={movie.Poster}
              alt={`${movie.Title} poster`}
              loading="lazy"
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center text-slate-600"
              aria-label="No poster available"
            >
              <Film size={24} strokeWidth={1.5} />
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
        </div>

        {/* Movie information */}
        <div className="flex min-w-0 flex-1 flex-col justify-center">
          <h3 className="truncate text-sm font-semibold text-slate-100 transition-colors group-hover:text-amber-300">
            {movie.Title}
          </h3>

          <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
            <CalendarDays size={14} strokeWidth={1.8} aria-hidden="true" />

            <span>{movie.Year}</span>
          </div>
        </div>

        {/* Arrow */}
        <ArrowRight
          size={18}
          strokeWidth={1.8}
          aria-hidden="true"
          className="shrink-0 translate-x-0 text-slate-600 transition-all duration-200 group-hover:translate-x-1 group-hover:text-amber-400"
        />
      </button>
    </li>
  );
}
