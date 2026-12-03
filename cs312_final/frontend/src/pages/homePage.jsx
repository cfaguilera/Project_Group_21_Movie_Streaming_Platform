import NavBar from "../components/navBar";
import MovieReviews from "../components/reviews";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { MovieRow } from "../components/movies.jsx";
import axios from "axios";
function HomePage(props) {
    const navigate = useNavigate();
    const location = useLocation();
    const [featuredMovie, setFeaturedMovie] = useState(null);
    const [selectedOption, setSelectedOption] = useState("ratingAsc");
    const currUser = location.state?.user ?? null;
    const requestedMovie = location.state?.movie ?? null;
    const currMovie = requestedMovie ?? featuredMovie;

    useEffect(() => {
      const controller = new AbortController();
      const config = { signal: controller.signal };
      const normalize = (genre) => String(genre ?? "").trim().toLowerCase();

      async function pickMovie() {
        try {
          let genre = "";
          if (currUser) {
            const preference = await axios.post("http://localhost:8000/checkpref", { user: currUser }, config)
              .catch(() => null);
            if (controller.signal.aborted) return;

            if (preference) {
              genre = normalize(preference.data.genre);
              if (!genre || genre === "none") {
                navigate("/questionaaire", { replace: true, state: { user: currUser } });
                return;
              }
            }
          }

          if (requestedMovie != null) return;

          const { data: movies } = await axios.get("http://localhost:8000/movies", config);
          const matches = genre ? movies.filter((movie) => normalize(movie.genre) === genre) : [];
          const pool = matches.length ? matches : movies;
          const movie = pool[Math.floor(Math.random() * pool.length)];

          if (!controller.signal.aborted) {
            setFeaturedMovie(movie?.movie_id ?? null);
          }
        } catch (error) {
          if (!controller.signal.aborted) {
            console.error("Could not pick a featured movie:", error);
          }
        }
      }

      pickMovie();

      return () => controller.abort();
    }, [currUser, requestedMovie, navigate]);

    function handleAddReview() {
      if (!currUser) {
        navigate("/signin", { state: { reviewMovie: currMovie } });
        return;
      }

      navigate("/addreview", { state: { user: currUser, movie: currMovie } });
    }

    return (
        <>
      <NavBar user={currUser}/>

      <main>
        <br/>
        <br/>
        <h1>Welcome to Boomer Streaming</h1>
        <br />
        {currMovie != null && (
          <>
            <MovieRow key={currMovie} id={currMovie} />

            <br />
            <button className="playButton" onClick={function() {navigate(`/watch/${currMovie}`, {state: {user: currUser}})}}></button>
            <br />
            <br />

            <div className="reviewSection">
              <div className="reviewSort sortControls">
                <select className="sortSelect" name="sorting" id="listing" aria-label="Sort reviews by" value={selectedOption}
                  onChange={(event) => setSelectedOption(event.target.value)}
                >
                  <option value="ratingAsc">Rating (Ascending)</option>
                  <option value="ratingDesc">Rating (Descending)</option>
                  <option value="likesHigh">Likes (High to Low)</option>
                  <option value="likesLow">Likes (Low to High)</option>
                </select>
              </div>
              <h1>Reviews</h1>
              <button id="makeReview" onClick={handleAddReview}>Add your own Review</button>
            </div>
            <br />
            <br />

            <div className="reviews">
              <MovieReviews key={currMovie} id={currMovie} sortBy={selectedOption} user={currUser} />
            </div>
          </>
        )}

      </main>
    </>
    )
}

export default HomePage;

