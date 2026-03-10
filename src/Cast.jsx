import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieCredits } from "./moviesApi";

export default function Cast() {
    const { movieId } = useParams();
    const [cast, setCast] = useState([]);

    useEffect(() => {
        getMovieCredits(movieId).then(setCast);
    }, [movieId]);

    return (
        <ul>
            {cast.map(a => (
                <li key={a.id}>{a.name}</li>
            ))}
        </ul>
    );
}