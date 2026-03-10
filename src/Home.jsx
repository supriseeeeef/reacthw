import { useEffect, useState } from "react";
import { getTrending } from "./moviesApi";
import { Link } from "react-router-dom";

export default function Home() {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        getTrending().then(setMovies);
    }, []);

    return (
        <div>
            <h1>Trending movies</h1>

            <ul>
                {movies.map(m => (
                    <li key={m.id}>
                        <Link to={`/movies/${m.id}`}>{m.title}</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}