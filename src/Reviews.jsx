import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieReviews } from "./moviesApi";

export default function Reviews() {
    const { movieId } = useParams();
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        getMovieReviews(movieId).then(setReviews);
    }, [movieId]);

    return (
        <ul>
            {reviews.map(r => (
                <li key={r.id}>
                    <b>{r.author}</b>
                    <p>{r.content}</p>
                </li>
            ))}
        </ul>
    );
}