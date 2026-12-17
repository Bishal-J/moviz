import Movie from "./Movie";
import type { Movie as MovieType } from "../types/movies";

interface MovieListProps {
  movies: MovieType[];
  onSelectMovie: (id: string) => void;
}

export default function MovieList({ movies, onSelectMovie }: MovieListProps) {
  return (
    <ul
      className="max-h-[calc(100vh-250px)] overflow-y-auto p-3 sm:p-4"
      aria-label="Movie search results"
    >
      {movies.map((movie) => (
        <Movie key={movie.imdbID} movie={movie} onSelectMovie={onSelectMovie} />
      ))}
    </ul>
  );
}
