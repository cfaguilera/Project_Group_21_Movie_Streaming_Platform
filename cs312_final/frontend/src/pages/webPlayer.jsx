import NavBar from "../components/navBar";
import MovieInfo from "../components/movieInfo";
import MovieReviews from "../components/reviews";
import { useState } from "react";
import {useLocation, useParams} from 'react-router-dom';
import {MoviePlayer} from "../components/movies.jsx";
import { useNavigate } from "react-router-dom";


function WebPlayer(props) {
    const { mov } = useParams();
    const { state } = useLocation();
    const navigate = useNavigate();

    const [selectedOption, setSelectedOption] = useState("ratingAsc");
    const currMovie = state?.movie ?? mov;
    const currUser = state?.user ?? null;

    function handleAddReview() {
      if (!currUser) {
        navigate("/signin", { state: { reviewMovie: currMovie } });
        return;
      }

      navigate("/addreview", { state: { user: currUser, movie: currMovie } });
    }
    
    return (
        
            <div>
                <NavBar user={state?.user}/>
                <br/>
                <br/>
                <h1>Web player</h1>
                <MoviePlayer key={mov} id={mov} />

                
                <MovieInfo id={mov}/>

                <div className="reviewSection">
                    <div className="reviewSort sortControls">
                    <select className="sortSelect" name="sorting" id="listing" aria-label="Sort reviews by" value={selectedOption}
                    onChange={(event) => setSelectedOption(event.target.value)}>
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
            </div>
    )
}

export default WebPlayer;

