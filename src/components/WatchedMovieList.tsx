import { Film } from "lucide-react";
import WatchedMovie from "./WatchedMovie";
import type { WatchedMovie as WatchedMovieType } from "../types/movies";

interface WatchedMoviesListProps {
  watched: WatchedMovieType[];
  onDeleteWatched: (id: string) => void;
}

export default function WatchedMoviesList({
  watched,
  onDeleteWatched,
}: WatchedMoviesListProps) {
  if (watched.length === 0) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center px-5 py-10 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-400/10 bg-amber-400/5 text-amber-400">
          <Film size={26} strokeWidth={1.5} aria-hidden="true" />
        </div>

        <h3 className="text-sm font-semibold text-white">
          Your watchlist is empty
        </h3>

        <p className="mt-2 max-w-xs text-xs leading-5 text-slate-500">
          Search for a movie and add it to your watched list to see it here.
        </p>
      </div>
    );
  }

  return (
    <ul
      className="max-h-[calc(100vh-430px)] overflow-y-auto p-3 sm:p-4"
      aria-label="Watched movies"
    >
      {watched.map((movie) => (
        <WatchedMovie
          key={movie.imdbID}
          movie={movie}
          onDeleteWatched={onDeleteWatched}
        />
      ))}
    </ul>
  );
}
