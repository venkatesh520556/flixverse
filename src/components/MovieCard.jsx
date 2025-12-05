// src/components/MovieCard.jsx
export default function MovieCard({ movie, onClick }) {
  const handleClick = (e) => {
    // Prevent accidental text selection double-click weirdness
    if (onClick) onClick(movie);
  };

  return (
    <div
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && handleClick()}
      className="cursor-pointer transform transition hover:scale-105 w-full"
    >
      <img
        src={
          movie.poster_path
            ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
            : "/placeholder.png"
        }
        alt={movie.title || movie.name}
        className="rounded-lg object-cover w-full h-48"
        style={{ minWidth: 160 }}
      />
    </div>
  );
}
