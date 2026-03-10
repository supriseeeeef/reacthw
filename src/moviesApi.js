import axios from "axios";

// removed
const API_KEY = "";

export const getTrending = async () => {
    const res = await axios.get(`https://api.themoviedb.org/3/trending/movie/day?api_key=${API_KEY}`);
    return res.data.results;
};
export const searchMovies = async query => {
    const res = await axios.get(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`);
    return res.data.results;
};
export const getMovieDetails = async id => {
    const res = await axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`);
    return res.data;
};
export const getMovieCredits = async id => {
    const res = await axios.get(`https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}`);
    return res.data.cast;
};
export const getMovieReviews = async id => {
    const res = await axios.get(`https://api.themoviedb.org/3/movie/${id}/reviews?api_key=${API_KEY}`);
    return res.data.results;
};