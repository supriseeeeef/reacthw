import { useState } from "react";
import { searchMovies } from "./moviesApi";
import { Link } from "react-router-dom";

export default function Movies() {
    const [query, setQuery] = useState("");
    const [movies, setMovies] = useState([]);

    const submit = e => {
        e.preventDefault();
        searchMovies(query).then(setMovies);
    };

    return (
        <div>
            <form onSubmit={submit}>
                <input value={query} onChange={e => setQuery(e.target.value)} />
                <button type="submit">Search</button>
            </form>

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