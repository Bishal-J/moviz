import { Clock3, Film, Star, Trash2, UserRound } from "lucide-react";
import type { WatchedMovie } from "../types/movies";

interface WatchedMovieProps {
  movie: WatchedMovie;
  onDeleteWatched: (id: string) => void;
}

export default function WatchedMovie({
  movie,
  onDeleteWatched,
}: WatchedMovieProps) {
  const hasPoster = movie.Poster && movie.Poster !== "N/A";

  const imdbRating = Number(movie.imdbRating);
  const runtime = Number(movie.Runtime.split(" ").at(0));

  return (
    <li className="group">
      <div className="flex gap-3 rounded-xl border border-transparent p-3 transition-all duration-200 hover:border-white/10 hover:bg-white/5 sm:gap-4">
        {/* Poster */}
        <div className="h-24 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-800 shadow-md">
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
        </div>

        {/* Movie info */}
        <div className="flex min-w-0 flex-1 flex-col justify-center">
          <div className="flex items-start gap-2">
            <h3 className="min-w-0 flex-1 truncate text-sm font-semibold text-slate-100 transition-colors group-hover:text-amber-300">
              {movie.Title}
            </h3>

            {/* Delete */}
            <button
              type="button"
              onClick={() => onDeleteWatched(movie.imdbID)}
              aria-label={`Remove ${movie.Title} from watched movies`}
              title="Remove from watched"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/5 bg-white/3 text-slate-500 transition-all hover:border-red-400/20 hover:bg-red-400/10 hover:text-red-400 focus:outline-none focus:ring-2 focus:ring-red-400/30"
            >
              <Trash2 size={14} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>

          {/* Ratings */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {/* IMDb rating */}
            <span className="inline-flex items-center gap-1 rounded-md border border-amber-400/10 bg-amber-400/10 px-2 py-1 text-[11px] font-medium text-amber-300">
              <Star
                size={12}
                strokeWidth={1.8}
                fill="currentColor"
                aria-hidden="true"
              />

              {Number.isFinite(imdbRating) ? imdbRating.toFixed(1) : "—"}
            </span>

            {/* User rating */}
            <span className="inline-flex items-center gap-1 rounded-md border border-purple-400/10 bg-purple-400/10 px-2 py-1 text-[11px] font-medium text-purple-300">
              <UserRound size={12} strokeWidth={1.8} aria-hidden="true" />

              {movie.userRating.toFixed(1)}
            </span>

            {/* Runtime */}
            <span className="inline-flex items-center gap-1 rounded-md border border-sky-400/10 bg-sky-400/10 px-2 py-1 text-[11px] font-medium text-sky-300">
              <Clock3 size={12} strokeWidth={1.8} aria-hidden="true" />

              {Number.isFinite(runtime) ? `${runtime} min` : "—"}
            </span>
          </div>
        </div>
      </div>
    </li>
  );
}
