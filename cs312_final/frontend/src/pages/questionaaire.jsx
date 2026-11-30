import { useState } from 'react'
import NavBar from "../components/navBar";
import { useNavigate, useLocation } from 'react-router-dom';
import axios from "axios";



function Questionnaire(props) {
    const navigate = useNavigate();
    const location = useLocation();
    const user = location.state.user;
    const [genPref, SetGen] = useState();
    //SetGen("Horror"); //default option
    function setPref(user, genre) {
        if (genre == "noselection" || genre == undefined)
        {
            return;
        }
        let info = {
            user: user,
            genre: genre
        }
        axios.post("http://localhost:8000/setgenre", info).then((res) => {
            console.log(res)
            
            navigate("/", {state: {user: user}});
        })
    }
    return (
        <>
            <NavBar user={user}/>
            <br />
            <h1>Account Questionnaire</h1>
            <br />
            <h2>Pick your preferred genre from the dropdown</h2>
            <br />
            <div className="questionaaireSort">
                <button className="sortButton" type="button" onClick={function() {setPref(user, genPref)}}>Select genre</button>
                <select className="sortSelect" onChange={e => SetGen(e.target.value)} name='movieSorting' id='prefferedGenre' aria-label="Genres">
                <option value="noselection"></option>
                <option value="Horror">Horror</option>
                <option value="Comedy">Comedy</option>
                <option value="Romance">Romance</option>
                <option value="Drama">Drama</option>
                </select>
            </div>
        </>
    )
}

export default Questionnaire;

