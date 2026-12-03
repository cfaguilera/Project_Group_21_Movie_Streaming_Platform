import NavBar from "../components/navBar";
import MovieReviews from "../components/reviews";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { MovieRow } from "../components/movies.jsx";
import axios from "axios";
function HomePage(props) {
    const navigate = useNavigate();
    const location = useLocation();
    const MAX_MOVIES = 3;
    const [featuredMovie] = useState(() => Math.floor(Math.random() * MAX_MOVIES) + 1);
    const [selectedOption, setSelectedOption] = useState("ratingAsc");
    const currUser = location.state?.user ?? null;
    const currMovie = location.state?.movie ?? featuredMovie;

    useEffect(() => {
      if (currUser == null) return;

      const controller = new AbortController();
      axios.post("http://localhost:8000/checkpref", { user: currUser }, {
        signal: controller.signal,
      }).then(({ data }) => {
        if (data.genre === "none" && !controller.signal.aborted) {
          navigate("/questionaaire", { state: { user: currUser } });
        }
      }).catch((error) => {
        if (!controller.signal.aborted) {
          console.error("Could not check genre preference:", error);
        }
      });

      return () => controller.abort();
    }, [currUser, navigate]);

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
        <MovieRow id={currMovie} />
      
        <br/>
        <button className="playButton" onClick={function() {navigate(`/watch/${currMovie}`, {state: {user: currUser}})}}></button>
        <br/>
        <br/>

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
          <button id='makeReview' onClick={handleAddReview}>Add your own Review</button>
        </div>
        <br />
        <br/>
        
        <div className='reviews'>
          <MovieReviews key={currMovie} id={currMovie} sortBy={selectedOption} user={currUser}/>
          
        </div>

      </main>
    </>
    )
}

export default HomePage;

