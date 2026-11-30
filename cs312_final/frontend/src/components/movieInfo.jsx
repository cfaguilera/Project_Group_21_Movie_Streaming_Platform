import { useEffect, useState } from "react";
import axios from 'axios'
function MovieInfo(props) {

    const [rating, setRating] = useState();
    const [desc, setDesc] = useState();

    const info = {
        id: props.id
    }

    useEffect(() => {
        async function getRating() {
            axios.post("http://localhost:8000/getinfo", info).then((res) => {
            console.log(res.data.rating.rating)
            setRating(res.data.rating.rating)
            })
        }
        getRating();
    }, []);

    useEffect(() => {
        async function getDesc() {
            axios.post("http://localhost:8000/getinfo", info).then((res) => {
            console.log(res.data.descr.desc)
            setDesc(res.data.descr.desc)
            
            })
        }
        getDesc();
    }, []);

    return (
        <>
            <div id="movieItems">
                {(typeof desc === 'undefined' || typeof rating === 'undefined') ? (
                    <p>Getting movie info... </p> 
                ) : (
                <div>
                    <p>Rating: {rating}★</p>
                    <p>{desc}</p>
                </div>
                )}
                
            </div>
        </>
    )
}

export default MovieInfo;
