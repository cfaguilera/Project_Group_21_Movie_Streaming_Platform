import NavBar from "../components/navBar";
import { useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
function SignIn() {
    const navigate = useNavigate();
    const { state } = useLocation();
    const [username, setUsername] = useState("");
    function changeUsernameInput(event) {
        setUsername(event.target.value);
    }
    const [pw, setPW] = useState("");
    function changePasswordInput(event) {
        setPW(event.target.value);
    }
    async function tryLogin() {
        try {
            const { data} = await axios.post("http://localhost:8000/login", {
                username,
                password: pw
            });

            if (data.valid !== "true") {
                window.alert("Invalid username or password");
                return;
            }

            if (state?.reviewMovie != null) {
                navigate("/addreview", { replace: true, state: { user: username, movie: state.reviewMovie } });
            } else {
                navigate("/", {state: { user: username } });
            }
        } catch (error) {
            console.error("Error logging in:", error);
            window.alert("An error occurred while trying to log in. Please try again later.");
        }
    }
    return (
        <div>
            <NavBar />
            <h1>Log in</h1>
            <h2>Username</h2>
            <input
                onChange={changeUsernameInput}
                type="text"
                placeholder=""
                value={username}
            />
            <h2>Password</h2>
            <input
                onChange={changePasswordInput}
                type="password"
                placeholder=""
                value={pw}
            />
            <br/>
            <br/>
            <button className="sortButton" onClick={tryLogin}>Log In</button>
        </div>
    )
}

export default SignIn;
