import NavBar from "../components/navBar";
import MovieReviews from "../components/reviews";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import MovieInfo from '../components/movieInfo';
import { MovieRow } from "../components/movies.jsx";
import axios from "axios";


function HomePage(props) {
    const [reviews, setReviews] = useState([]);
    const [selectedOption, setSelectedOption] = useState("ratingAsc");
    


    const navigate = useNavigate();
    const location = useLocation();
    let currUser = location.state?.user ?? null;

    useEffect(function() {
      if (currUser === null || currUser === undefined) {
        return;
      }
      const controller = new AbortController();

      axios.post("http://localhost:8000/checkpref", {user: currUser}, {signal: controller.signal})
        .then(function() {
          navigate("/questionaaire", {state: {user: currUser}});
        })
        .catch(function(error) {
          if (!controller.signal.aborted) {
            console.error("Could not check preferences:", error);
          }
        });
      return function() {
        controller.abort();
      }
    }, [currUser, navigate]);
    const currMovie = 1;
    return (
        <>
      <NavBar 
      user={currUser}
      />

      <main>
        <br/>
        <br/>
        <h1>Welcome to Boomer Streaming {props.user}</h1>
        <br />
        <MovieRow id={currMovie} />
        <br/>
        <button className="playButton" onClick={function() {navigate(`/watch/${currMovie}`)}}></button>
        <br/>
        <br/>

        <div className="reviewSection">
          <div className="reviewSort sortControls">
            <select className="sortSelect" name='sorting' id='listing' aria-label="Sort reviews by" value={selectedOption} onChange={(event) => setSelectedOption(event.target.value)}>
              <option value="ratingAsc">Rating (Ascending)</option>
              <option value="ratingDesc">Rating (Descending)</option>
              <option value="likesHigh">Likes (High to Low)</option>
              <option value="likesLow">Likes (Low to High)</option>
            </select>
          </div>
          <h1>Reviews</h1>
          <button id='makeReview'>Add your own Review</button>
        </div>
        <br />
        <br/>
        
        <div className='reviews'>
          <MovieReviews id={currMovie} sortby={selectedOption}/>
        
        </div>

      </main>
    </>
    )
}

export default HomePage;

