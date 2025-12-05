import MovieCard from "./MovieCard";
import { useRef } from "react";

export default function MovieRow({ title, movies, onMovieClick, fetchMore }) {
  const rowRef = useRef(null);

  const handleScroll = () => {
    if (!fetchMore) return; // prevent error

    const row = rowRef.current;
    if (!row) return;

    // If user scrolled near end → load more
    if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 200) {
      fetchMore();
    }
  };

  return (
    <div className="px-6 mb-6">
      <h2 className="text-xl font-semibold mb-2">{title}</h2>

      <div
        ref={rowRef}
        onScroll={handleScroll}
        className="flex overflow-x-scroll gap-4 scrollbar-hide"
      >
        {movies.map((movie, index) => (
          <MovieCard
            key={`${movie.id}_${index}`} // ✅ unique key always
            movie={movie}
            onClick={onMovieClick}
          />
        ))}
      </div>
    </div>
  );
}
