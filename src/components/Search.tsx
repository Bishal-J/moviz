import { Search as SearchIcon } from "lucide-react";
import { useEffect, useRef } from "react";

interface SearchProps {
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
}

export default function Search({ query, setQuery }: SearchProps) {
  const inputEl = useRef<HTMLInputElement | null>(null);

  useEffect(function () {
    function callback(event: KeyboardEvent) {
      if (document.activeElement === inputEl.current) return;

      if (event.code === "Enter") {
        inputEl.current?.focus();
        setQuery("");
      }
    }

    document.addEventListener("keydown", callback);
    return () => document.removeEventListener("keydown", callback);
  }, []);

  return (
    <div className="group relative w-full sm:flex-1 md:max-w-2xl">
      <label htmlFor="movie-search" className="sr-only">
        Search movies
      </label>

      <SearchIcon
        size={18}
        strokeWidth={1.8}
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 transition-colors duration-200 group-focus-within:text-amber-400"
      />

      <input
        id="movie-search"
        ref={inputEl}
        className="w-full rounded-xl border border-white/10 bg-white/6 py-3 pl-11 pr-4 text-sm text-white shadow-inner shadow-black/10 outline-none transition-all duration-200 placeholder:text-slate-500 hover:border-white/20 hover:bg-white/8 focus:border-amber-400/50 focus:bg-white/8 focus:ring-4 focus:ring-amber-400/10"
        type="search"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoComplete="off"
      />
    </div>
  );
}
