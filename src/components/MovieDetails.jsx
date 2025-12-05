export default function MovieDetails({ movie, onClose }) {
  if (!movie) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-start overflow-y-scroll py-10 z-50">
      
      <div className="bg-gray-900 p-6 rounded-xl max-w-3xl w-full relative text-white">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 bg-red-600 px-3 py-1 rounded-lg hover:bg-red-700"
        >
          ✕
        </button>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-4">{movie.title}</h1>

        {/* Poster */}
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          className="rounded-lg mb-4"
        />

        {/* Overview */}
        <p className="text-gray-300 mb-4">{movie.overview}</p>

        {/* Extra Info */}
        <p className="text-gray-400">
          ⭐ <span className="text-yellow-400">{movie.vote_average}</span> Rating
        </p>

        <p className="text-gray-400">
          📅 Release Date: {movie.release_date}
        </p>

      </div>
    </div>
  );
}
