import axios from "axios";

const API_KEY = "5b6b5422e1ec9c1662d1658b48599eef";
const BASE_URL = "https://api.themoviedb.org/3";

// Trending with pagination
export const getTrendingMovies = async (page = 1) => {
  const res = await axios.get(
    `${BASE_URL}/trending/movie/week?api_key=${API_KEY}&page=${page}`
  );
  return res.data.results;
};

// Popular with pagination
export const getPopularMovies = async (page = 1) => {
  const res = await axios.get(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`
  );
  return res.data.results;
};

// Top Rated with pagination
export const getTopRatedMovies = async (page = 1) => {
  const res = await axios.get(
    `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&page=${page}`
  );
  return res.data.results;
};

// Genre with pagination
export const getMoviesByGenre = async (genreId, page = 1) => {
  const res = await axios.get(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&page=${page}`
  );
  return res.data.results;
};


// ⭐ SEARCH MOVIES
export const searchMovies = async (query) => {
  const res = await axios.get(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
  );
  return res.data.results;
};

// tmdb.js (append)
export const getMovieDetails = async (movieId) => {
  const res = await axios.get(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&append_to_response=credits`);
  return res.data; // includes credits
};

export const getMovieVideos = async (movieId) => {
  const res = await axios.get(`${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}`);
  return res.data.results; // array of videos (YouTube, etc)
};

