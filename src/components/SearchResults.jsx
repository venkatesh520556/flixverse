import MovieCard from "./MovieCard";

export default function SearchResults({ results, onMovieClick }) {
  if (!results || results.length === 0) return null;

  return (
    <div className="mt-28 px-6">
      <h2 className="text-2xl font-semibold mb-3">Search Results</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {results.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onClick={onMovieClick}
          />
        ))}
      </div>
    </div>
  );
}
