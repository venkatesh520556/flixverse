import { useEffect, useState } from "react";
import { getTrendingMovies } from "../tmdb";

export default function HeroBanner({ onMovieClick }) {
  const [slides, setSlides] = useState([]);
  const [index, setIndex] = useState(0);

  // Fetch trending movies
  useEffect(() => {
    async function loadHero() {
      const data = await getTrendingMovies();
      setSlides(data.slice(0, 6)); // top 6 for carousel
    }
    loadHero();
  }, []);

  // Autoplay every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % 6);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  if (slides.length === 0) return null;

  const movie = slides[index];

  return (
    <div className="relative h-[70vh] w-full overflow-hidden text-white">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
        }}
      />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>

      {/* Content */}
      <div className="absolute bottom-16 left-10 max-w-2xl">
        <h1 className="text-4xl font-bold drop-shadow-lg">
          {movie.title}
        </h1>

        <p className="mt-3 text-gray-300 line-clamp-3 drop-shadow">
          {movie.overview}
        </p>

        {/* IMDb Rating */}
        <p className="mt-3 text-yellow-400 font-semibold">
          ⭐ IMDb: {movie.vote_average.toFixed(1)}
        </p>

        {/* Buttons */}
        <div className="mt-5 flex gap-4">
          <button
            onClick={() => onMovieClick(movie)}
            className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg font-semibold"
          >
            Watch Trailer
          </button>

          <button
            onClick={() => onMovieClick(movie)}
            className="bg-gray-700 hover:bg-gray-600 px-5 py-2 rounded-lg font-semibold"
          >
            More Info
          </button>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`h-2 w-6 rounded-full transition-all duration-300 ${
              i === index ? "bg-red-600" : "bg-gray-500"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
