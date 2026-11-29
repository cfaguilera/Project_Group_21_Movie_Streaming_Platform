import NavBar from "../components/navBar";
import MovieInfo from "../components/movieInfo";

import {useLocation, useParams} from 'react-router-dom';
import {MoviePlayer} from "../components/movies.jsx";
function WebPlayer() {
    const { mov } = useParams();
    const { state } = useLocation();
    return (
        
            <div>
                <NavBar user={state?.user}/>
                <br/>
                <br/>
                <h1>Web player</h1>
                <MoviePlayer key={mov} id={mov} />

                
                <MovieInfo/>
            </div>
                )
            }
            export default WebPlayer;
