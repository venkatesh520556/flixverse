import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import HeroBanner from "./components/HeroBanner";
import MovieRow from "./components/MovieRow";
import SearchResults from "./components/SearchResults";
import MovieModal from "./components/MovieModal";

import {
  getTrendingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getMoviesByGenre,
  searchMovies,
  getMovieDetails,
  getMovieVideos,
} from "./tmdb";

export default function App() {
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [action, setAction] = useState([]);
  const [comedy, setComedy] = useState([]);

  const [searchData, setSearchData] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Pagination pages
  const [pages, setPages] = useState({
    trending: 1,
    popular: 1,
    topRated: 1,
    action: 1,
    comedy: 1,
  });

  // Load initial data
  useEffect(() => {
    loadInitial();
  }, []);

  async function loadInitial() {
    setTrending(await getTrendingMovies(1));
    setPopular(await getPopularMovies(1));
    setTopRated(await getTopRatedMovies(1));
    setAction(await getMoviesByGenre(28, 1));
    setComedy(await getMoviesByGenre(35, 1));
  }

  // Merge unique results
  function mergeUnique(oldList, newList) {
    const map = new Map();
    [...oldList, ...newList].forEach((m) => map.set(m.id, m));
    return [...map.values()];
  }

  // Infinite scroll loaders
  const fetchMoreTrending = async () => {
    const p = pages.trending + 1;
    const more = await getTrendingMovies(p);
    setTrending((prev) => mergeUnique(prev, more));
    setPages((prev) => ({ ...prev, trending: p }));
  };

  const fetchMorePopular = async () => {
    const p = pages.popular + 1;
    const more = await getPopularMovies(p);
    setPopular((prev) => mergeUnique(prev, more));
    setPages((prev) => ({ ...prev, popular: p }));
  };

  const fetchMoreTopRated = async () => {
    const p = pages.topRated + 1;
    const more = await getTopRatedMovies(p);
    setTopRated((prev) => mergeUnique(prev, more));
    setPages((prev) => ({ ...prev, topRated: p }));
  };

  const fetchMoreAction = async () => {
    const p = pages.action + 1;
    const more = await getMoviesByGenre(28, p);
    setAction((prev) => mergeUnique(prev, more));
    setPages((prev) => ({ ...prev, action: p }));
  };

  const fetchMoreComedy = async () => {
    const p = pages.comedy + 1;
    const more = await getMoviesByGenre(35, p);
    setComedy((prev) => mergeUnique(prev, more));
    setPages((prev) => ({ ...prev, comedy: p }));
  };

  // Search
  const handleSearch = async (query) => {
    if (!query.trim()) return setSearchData([]);
    setSearchData(await searchMovies(query));
  };

  // When user clicks movie card
  const handleMovieClick = async (movie) => {
    const details = await getMovieDetails(movie.id);
    const videos = await getMovieVideos(movie.id);
    const yt = videos.find((v) => v.site === "YouTube");

    setSelectedMovie({
      ...details,
      cast: details?.credits?.cast?.slice(0, 5) || [],
      trailer: yt ? `https://youtube.com/watch?v=${yt.key}` : null,
    });
  };

  return (
    <div className="bg-black min-h-screen text-white">
      {/* Navbar */}
      <Navbar onSearch={handleSearch} />

      {/* Hero Banner */}
      <HeroBanner trending={trending} onMovieClick={handleMovieClick} />

      {/* Search Results */}
      <SearchResults results={searchData} onMovieClick={handleMovieClick} />

      {/* Movie Rows */}
      <MovieRow
        title="Trending Movies"
        movies={trending}
        onMovieClick={handleMovieClick}
        fetchMore={fetchMoreTrending}
      />

      <MovieRow
        title="Popular Movies"
        movies={popular}
        onMovieClick={handleMovieClick}
        fetchMore={fetchMorePopular}
      />

      <MovieRow
        title="Top Rated"
        movies={topRated}
        onMovieClick={handleMovieClick}
        fetchMore={fetchMoreTopRated}
      />

      <MovieRow
        title="Action Movies"
        movies={action}
        onMovieClick={handleMovieClick}
        fetchMore={fetchMoreAction}
      />

      <MovieRow
        title="Comedy Movies"
        movies={comedy}
        onMovieClick={handleMovieClick}
        fetchMore={fetchMoreComedy}
      />

      {/* Modal */}
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </div>
  );
}
