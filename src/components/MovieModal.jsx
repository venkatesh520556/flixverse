export default function MovieModal({ movie, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 overflow-auto">
      <div className="bg-gray-900 p-6 rounded-lg max-w-2xl w-full relative shadow-lg">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-white text-3xl hover:text-red-400"
        >
          ✖
        </button>

        {/* Poster */}
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          className="rounded-lg w-48 mx-auto mb-4"
        />

        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-2">{movie.title}</h2>

        {/* ⭐ IMDb Rating Badge */}
        <div className="flex justify-center my-3">
          <div className="flex items-center gap-2 bg-yellow-400 text-black font-bold px-4 py-1 rounded-md shadow-md">
            <span className="text-sm">IMDb</span>
            <span className="text-lg">{movie.vote_average?.toFixed(1)}</span>
            {/* <span className="text-lg">{movie.vote_average?.toFixed(1)}</span> */}

          </div>
        </div>

        {/* Overview */}
        <p className="text-gray-300 text-sm mb-4">{movie.overview}</p>

        {/* Cast */}
        {movie.cast && movie.cast.length > 0 && (
          <>
            <h3 className="text-xl font-semibold mb-2">Top Cast</h3>
            <ul className="mb-4 space-y-1">
              {movie.cast.map((actor) => (
                <li key={actor.id} className="text-gray-400">
                  🎭 {actor.name} → <span className="text-white">{actor.character}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        {/* Trailer Button */}
        {movie.trailer && (
          <a
            href={movie.trailer}
            target="_blank"
            className="block text-center bg-red-600 py-2 rounded-lg hover:bg-red-700 mt-4"
          >
            ▶ Watch Trailer
          </a>
        )}

      </div>
    </div>
  );
}
