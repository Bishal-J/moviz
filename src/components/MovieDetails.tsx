import { ArrowLeft, Check, CircleAlert, Film, Plus, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Movie, WatchedMovie } from "../types/movies";
import Loader from "./Loader";
import StarRating from "./StarRating";

interface MovieDetailsProps {
  selectedId: string;
  onCloseMovie: () => void;
  onAddWatched: (movie: WatchedMovie) => void;
  watched: WatchedMovie[];
}

const KEY = "f84fc31d";

export default function MovieDetails({
  selectedId,
  onCloseMovie,
  onAddWatched,
  watched,
}: MovieDetailsProps) {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [userRating, setUserRating] = useState(0);

  const countRef = useRef(0);

  useEffect(() => {
    if (userRating) {
      countRef.current += 1;
    }
  }, [userRating]);

  const watchedMovie = watched.find((movie) => movie.imdbID === selectedId);

  const isWatched = Boolean(watchedMovie);

  useEffect(function () {
    const callback = function (event: KeyboardEvent) {
      if (event.code === "Escape") {
        onCloseMovie();
      }
    };

    document.addEventListener("keydown", callback);

    return function () {
      document.removeEventListener("keydown", callback);
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function getMovieDetails() {
      try {
        setIsLoading(true);
        setError("");
        setMovie(null);
        setUserRating(0);

        const res = await fetch(
          `https://www.omdbapi.com/?apikey=${KEY}&i=${selectedId}`,
          {
            signal: controller.signal,
          },
        );

        if (!res.ok) {
          throw new Error("Something went wrong while loading the movie.");
        }

        const data = await res.json();

        if (data.Response === "False") {
          throw new Error(data.Error || "Movie details not found.");
        }

        setMovie(data);
      } catch (error: unknown) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        setError(
          error instanceof Error
            ? error.message
            : "Unable to load movie details.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    getMovieDetails();

    return () => controller.abort();
  }, [selectedId]);

  useEffect(
    function () {
      if (!movie?.Title) return;
      document.title = movie?.Title || "Moviz ";

      return function () {
        document.title = "Moviz";
      };
    },
    [movie?.Title],
  );

  function handleAdd() {
    if (!movie || userRating === 0 || isWatched) return;

    const newWatchedMovie: WatchedMovie = {
      ...movie,
      userRating,
      countRatingDecisions: countRef.current,
    };

    onAddWatched(newWatchedMovie);
    onCloseMovie();
  }

  const hasPoster = movie?.Poster && movie.Poster !== "N/A";

  return (
    <div className="relative min-h-96 overflow-hidden bg-slate-950/20">
      {/* Loading */}
      {isLoading && <Loader />}

      {/* Error */}
      {!isLoading && error && (
        <div className="flex min-h-96 flex-col items-center justify-center px-5 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-red-400/20 bg-red-400/10 text-red-400">
            <CircleAlert size={24} strokeWidth={1.8} aria-hidden="true" />
          </div>

          <h3 className="text-sm font-semibold text-white">
            Unable to load movie
          </h3>

          <p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">
            {error}
          </p>

          <button
            type="button"
            onClick={onCloseMovie}
            className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-amber-400/30"
          >
            <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
            Go back
          </button>
        </div>
      )}

      {/* Movie details */}
      {!isLoading && !error && movie && (
        <>
          {/* Close / back button */}
          <button
            type="button"
            onClick={onCloseMovie}
            aria-label="Go back to watched movies"
            className="absolute left-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-slate-950/70 text-slate-300 shadow-lg backdrop-blur-md transition-all hover:border-white/20 hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-amber-400/40"
          >
            <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
          </button>

          {/* Hero */}
          <header className="relative overflow-hidden border-b border-white/10">
            {hasPoster && (
              <div className="absolute inset-0">
                <img
                  src={movie.Poster}
                  alt=""
                  className="h-full w-full scale-110 object-cover opacity-20 blur-2xl"
                  aria-hidden="true"
                />
              </div>
            )}

            <div className="absolute inset-0 bg-linear-to-b from-slate-950/50 via-slate-950/80 to-slate-950" />

            <div className="relative flex flex-col gap-6 px-5 pb-7 pt-16 sm:flex-row sm:items-end">
              {/* Poster */}
              <div className="mx-auto h-64 w-44 shrink-0 overflow-hidden rounded-xl bg-slate-800 shadow-2xl shadow-black/50 sm:mx-0 sm:h-56 sm:w-38">
                {hasPoster ? (
                  <img
                    src={movie.Poster}
                    alt={`Poster of ${movie.Title}`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    className="flex h-full w-full items-center justify-center text-slate-600"
                    aria-label="No poster available"
                  >
                    <Film size={42} strokeWidth={1.2} />
                  </div>
                )}
              </div>

              {/* Movie information */}
              <div className="flex min-w-0 flex-1 flex-col justify-end">
                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {movie.Title}
                </h2>

                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-400">
                  {movie.Released && <span>{movie.Released}</span>}

                  {movie.Runtime && (
                    <>
                      <span className="text-slate-600">•</span>
                      <span>{movie.Runtime}</span>
                    </>
                  )}

                  {movie.Year && (
                    <>
                      <span className="text-slate-600">•</span>
                      <span>{movie.Year}</span>
                    </>
                  )}
                </div>

                {movie.Genre && (
                  <p className="mt-3 text-sm text-slate-400">{movie.Genre}</p>
                )}

                {/* IMDb rating */}
                <div className="mt-4 flex w-fit items-center gap-2 rounded-lg border border-amber-400/20 bg-amber-400/10 px-3 py-2">
                  <Star
                    size={17}
                    strokeWidth={1.8}
                    fill="currentColor"
                    className="text-amber-400"
                    aria-hidden="true"
                  />

                  <span className="font-semibold text-amber-300">
                    {movie.imdbRating}
                  </span>

                  <span className="text-xs text-slate-400">IMDb Rating</span>
                </div>
              </div>
            </div>
          </header>

          {/* Content */}
          <section className="space-y-6 px-5 py-6">
            {/* Rating */}
            <div className="rounded-xl border border-amber-400/10 bg-linear-to-br from-amber-400/[0.07] to-transparent p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Your rating
                  </p>

                  {isWatched && watchedMovie && (
                    <p className="mt-1 text-sm text-slate-400">
                      You rated this movie{" "}
                      <span className="font-semibold text-amber-300">
                        {watchedMovie.userRating}/10
                      </span>
                    </p>
                  )}
                </div>

                {isWatched && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/10 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-400">
                    <Check size={13} strokeWidth={2.5} aria-hidden="true" />
                    Watched
                  </span>
                )}
              </div>

              {!isWatched && (
                <div className="mt-4">
                  <StarRating
                    maxRating={10}
                    size={24}
                    onSetRating={setUserRating}
                  />

                  {userRating > 0 && (
                    <button
                      type="button"
                      onClick={handleAdd}
                      className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-amber-400 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-400/10 transition hover:bg-amber-300 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-amber-300/50"
                    >
                      <Plus size={17} strokeWidth={2.5} aria-hidden="true" />
                      Add to watched
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Plot */}
            {movie.Plot && (
              <div>
                <h3 className="mb-2 text-sm font-semibold text-slate-200">
                  Overview
                </h3>

                <p className="text-sm leading-7 text-slate-400">{movie.Plot}</p>
              </div>
            )}

            {/* Credits */}
            <div className="grid gap-3 sm:grid-cols-2">
              {movie.Actors && (
                <div className="rounded-xl border border-white/5 bg-white/3 p-4">
                  <p className="text-xs uppercase tracking-wider text-slate-500">
                    Starring
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {movie.Actors}
                  </p>
                </div>
              )}

              {movie.Director && (
                <div className="rounded-xl border border-white/5 bg-white/3 p-4">
                  <p className="text-xs uppercase tracking-wider text-slate-500">
                    Directed by
                  </p>

                  <p className="mt-2 text-sm text-slate-300">
                    {movie.Director}
                  </p>
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
