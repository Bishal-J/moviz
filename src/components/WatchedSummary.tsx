import { Clock3, Film, Star, UserRound } from "lucide-react";
import type { WatchedMovie } from "../types/movies";
import { average } from "../utils/helpers";

interface WatchedSummaryProps {
  watched: WatchedMovie[];
}

export default function WatchedSummary({ watched }: WatchedSummaryProps) {
  const avgImdbRating = average(
    watched.map((movie) => Number(movie.imdbRating)),
  );

  const avgUserRating = average(watched.map((movie) => movie.userRating));

  const avgRuntime = average(
    watched.map((movie) => Number(movie.Runtime.split(" ").at(0))),
  );

  const formatAverage = (value: number) =>
    Number.isFinite(value) ? value.toFixed(1) : "—";

  return (
    <section className="border-b border-white/10 bg-white/2 px-4 py-5 sm:px-5">
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-white">Your statistics</h2>

        <p className="mt-1 text-xs text-slate-500">
          A quick look at your movie history
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {/* Movies */}
        <div className="group rounded-xl border border-white/5 bg-white/3 p-3.5 transition-colors hover:border-white/10 hover:bg-white/5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">Movies</p>

            <Film
              size={15}
              strokeWidth={1.7}
              aria-hidden="true"
              className="text-slate-500 transition-colors group-hover:text-slate-300"
            />
          </div>

          <p className="mt-2 text-xl font-bold tracking-tight text-white">
            {watched.length}
          </p>
        </div>

        {/* IMDb */}
        <div className="group rounded-xl border border-white/5 bg-white/3 p-3.5 transition-colors hover:border-white/10 hover:bg-white/5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">IMDb rating</p>

            <Star
              size={15}
              strokeWidth={1.7}
              fill="currentColor"
              aria-hidden="true"
              className="text-amber-400/70 transition-colors group-hover:text-amber-400"
            />
          </div>

          <p className="mt-2 text-xl font-bold tracking-tight text-white">
            {formatAverage(avgImdbRating)}

            <span className="ml-1 text-xs font-normal text-slate-500">
              / 10
            </span>
          </p>
        </div>

        {/* User rating */}
        <div className="group rounded-xl border border-white/5 bg-white/3 p-3.5 transition-colors hover:border-white/10 hover:bg-white/5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">Your rating</p>

            <UserRound
              size={15}
              strokeWidth={1.7}
              aria-hidden="true"
              className="text-purple-400/70 transition-colors group-hover:text-purple-400"
            />
          </div>

          <p className="mt-2 text-xl font-bold tracking-tight text-white">
            {formatAverage(avgUserRating)}

            <span className="ml-1 text-xs font-normal text-slate-500">
              / 10
            </span>
          </p>
        </div>

        {/* Runtime */}
        <div className="group rounded-xl border border-white/5 bg-white/3 p-3.5 transition-colors hover:border-white/10 hover:bg-white/5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">Avg. runtime</p>

            <Clock3
              size={15}
              strokeWidth={1.7}
              aria-hidden="true"
              className="text-sky-400/70 transition-colors group-hover:text-sky-400"
            />
          </div>

          <p className="mt-2 text-xl font-bold tracking-tight text-white">
            {formatAverage(avgRuntime)}

            <span className="ml-1 text-xs font-normal text-slate-500">min</span>
          </p>
        </div>
      </div>
    </section>
  );
}
