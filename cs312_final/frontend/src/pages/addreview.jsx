import NavBar from "../components/navBar";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { MovieRow } from "../components/movies.jsx";
import axios from "axios";
import { Navigate } from "react-router-dom";

function addReview(props) {
    const navigate = useNavigate();
    const location = useLocation();
    const currUser = location.state?.user ?? null;
    const currMovie = location.state?.movie ?? null;

    const [movieTitle, setMovieTitle] = useState("");

    const [reviewTitle, setReviewTitle] = useState("");
    const [reviewContent, setReviewContent] = useState("");
    const [reviewRating, setReviewRating] = useState(1);

    useEffect(() => {
        if (currMovie == null) {
            return;
        }

        const controller = new AbortController();

        axios.post("http://localhost:8000/getmovie", { movie_id: currMovie }, { signal: controller.signal })
        .then(({ data }) => setMovieTitle(data?.title ?? ""))
        .catch((error) => {
            if (!controller.signal.aborted) {
                console.error("Could not load movie title:", error);
            }
        });

        return() => controller.abort();
    }, [currMovie]);

    const handleSubmit = async (error) => {
        error.preventDefault();
        try {
            await axios.post("http://localhost:8000/addreview", {
                movie_id: currMovie,
                content: reviewContent,
                rating: reviewRating,
                author_id: currUser.user_id,
                author: currUser,
                title: reviewTitle
            });
            navigate("/", { state: { user: currUser, movie: currMovie } });
        } catch (error) {
            console.error("Error adding review:", error);
        }
    };

    if (!currUser) {
        return <Navigate to="/signin" replace state={{ reviewMovie: currMovie }} />;
    }

    return (
        <div>
            <NavBar user={currUser} />
            <main className="addReviewPage">
                <h1>{movieTitle ? `Add a review for ${movieTitle}` : "Add a Review"}</h1>
                <form className="addReviewForm" onSubmit={handleSubmit}>
                    <div className="addReviewField">
                        <label htmlFor="title">Title</label>
                        <input
                            type="text"
                            id="title"
                            value={reviewTitle}
                            onChange={(e) => setReviewTitle(e.target.value)}
                        />
                    </div>
                    <div className="addReviewField">
                        <label htmlFor="content">Review</label>
                        <textarea
                            id="content"
                            rows={5}
                            value={reviewContent}
                            onChange={(e) => setReviewContent(e.target.value)}
                        />
                    </div>
                    <div className="addReviewField">
                        <label htmlFor="rating">Rating</label>
                        <select
                            className="sortSelect"
                            id="rating"
                            value={reviewRating}
                            onChange={(e) => setReviewRating(parseInt(e.target.value))}
                        >
                            <option value={1}>1 / 5</option>
                            <option value={2}>2 / 5</option>
                            <option value={3}>3 / 5</option>
                            <option value={4}>4 / 5</option>
                            <option value={5}>5 / 5</option>
                        </select>
                    </div>
                    <button className="sortButton" type="submit">Submit Review</button>
                </form>
            </main>
        </div>
    );
}

export default addReview;
