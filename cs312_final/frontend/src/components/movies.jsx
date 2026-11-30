import {useEffect, useState} from 'react'
import axios from 'axios';
function MovieRow(props)
{
    
    const [movie, setMovie] = useState({});

    let info = {
        movie_id: props.id
    }
    useEffect(() => {
        axios.post("http://localhost:8000/getmovie", info).then((res) => {
            setMovie(res.data)
        })
    }, [])
    
    return (
        <div>
            {(typeof thisMovie === undefined) ? (
                <p>Loading movie...</p>
            ) : (

           <div className='movieRow'> 
          <img id ="movieImage" src={movie.poster}
           alt="Hero"/> 
           <div id="movieItems">
          <h2>{movie.title}</h2> 
          <p> {movie.rating}★</p>
          <p>{movie.desc}</p>
          </div>
          
        </div>
        )
                
         }
         </div>
    )
}
function MoviePlayer({ id }) {
    const [movie, setMovie] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();
        axios.post("http://localhost:8000/getmovie", { movie_id: id }, {
            signal: controller.signal,
        }).then(({ data }) => {
            if (!data?.vid) {
                setError("This movie has no video available.");
                return;
            }
            setMovie(data);
        }).catch(() => {
            if (!controller.signal.aborted) setError("Could not load this movie.");
        });

        return () => controller.abort();
    }, [id]);

    if (error) return <p role="alert">{error}</p>;
    if (!movie) return <p>Loading movie...</p>;

    return (
        <div>
            <h2>{movie.title}</h2>
            <video
                width="90%" height="50%" src={movie.vid} controls autoPlay playsInline
                onError={() => setError("Could not play this video.")}
            >
                Your browser does not support this video.
            </video>
        </div>
    );
}
export {MovieRow, MoviePlayer}
