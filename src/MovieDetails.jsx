import { useEffect, useState } from "react";
import { getMovieById } from "./moviesApi";

export default function MovieDetails() {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getMovieById("tt3896198").then(setMovie);
  }, []);

  if (!movie) return <div>Loading...</div>;

  return (
    <div>
      <h1>{movie.Title}</h1>
      <p>{movie.Plot}</p>
      <img src={movie.Poster} alt={movie.Title} />
    </div>
  );
}