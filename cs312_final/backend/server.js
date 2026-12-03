import pg from "pg";
import express from "express"
import bodyParser from "body-parser";
import cors from "cors";

import { dirname } from "path";
import { fileURLToPath } from "url";
const streamDB = new pg.Client({
    user: "postgres",
    host: "localhost",
    database: "streamingdb",
    password: "CLU2",
    port: 5432,
});
const app = express();
const port = 8000;
let currUser = null;
streamDB.connect();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(bodyParser.urlencoded({ extended: true}));
app.use(express.static("public"));
app.use(bodyParser.json());

app.post("/getmovie", async (req, res) => {

    await updateRating(req.body.movie_id);
    let thisMovie = await streamDB.query("SELECT * FROM movies WHERE movie_id='" + req.body.movie_id + "'");
    //res.json(thisMovie)
    //console.log(thisMovie.rows[0])
    let test = {
        "title": "movie title",
        "desc": "movie desc",
        "year": "movie year",
        "rating": "rating"
    }
    res.json(thisMovie.rows[0])


});



app.post("/signup", async (req, res) => {
    let isValid = await streamDB.query("SELECT * FROM users WHERE username='" + req.body.username + "'");
    if (isValid.rows[0] != undefined || req.body.pw == "")
    {
        console.log("username exists")
        res.json({"valid": "false"});
    }
    else
    {
        res.json({"valid": "true"});
        await streamDB.query("INSERT INTO users (username, genrepref, password) VALUES ($1, $2, $3)", [req.body.username, "none", req.body.password]);
    }
})

app.post("/login", async (req, res) => {
    let validName = await streamDB.query("SELECT * FROM users WHERE username='" + req.body.username + "'");
    let correctPw = await streamDB.query("SELECT password FROM users WHERE username='" + req.body.username + "'");
    if (correctPw != undefined)
    {
        //console.log(correctPw.rows[0].password)
    }
    
    if (validName.rows == undefined)
    {
        console.log("Invalid Username")
        return;
    }
    else
    {
        let correctPw = await streamDB.query("SELECT password FROM users WHERE username='" + req.body.username + "'");
        if (correctPw.rows[0] != undefined)
        {
            if (correctPw.rows[0].password == req.body.password)
            {
                res.json({"valid": "true"});
                return;
            }
        }
        
    }
    res.json({"valid": "false"});

})


app.post("/checkpref", async (req, res) => {
    let checkPref = await streamDB.query("SELECT genrepref FROM users WHERE username='" + req.body.user + "'");
    //console.log(checkPref.rows[0].genrepref);
    try {
        if (checkPref.rows[0].genrepref != null)
        {
            res.json({"genre": checkPref.rows[0].genrepref})
            return;
        }
    }
    catch (error)
    {
        res.json({"genre": "none"})
    }
})

app.get("/movies", async (req, res) => {
    const search = typeof req.query.search === 'string' ? req.query.search.trim(): "";
    const result = search ? await streamDB.query("SELECT * FROM public. movies WHERE strpos(lower(title), lower($1)) > 0", [search]) : await streamDB.query("SELECT * FROM public.movies")
    res.json(result.rows);
})
app.post("/getreviews", async (req, res) => {
    

    const allReviews = await streamDB.query("SELECT * FROM reviews WHERE movie_id='" + req.body.movID + "'");
    res.json(allReviews.rows)
});
app.post("/setgenre", async (req, res) => {
    

    await streamDB.query("UPDATE users SET genrepref = '" + req.body.genre + "' WHERE username='" + req.body.user + "'");
    let response = {
        success: "true"
    }
    res.json(response);
});


app.post("/addreview", async (req, res) => {
    await streamDB.query("INSERT INTO public.reviews (content, rating, helpful, movie_id, author_id, author, title) VALUES ($1, $2, $3, $4, $5, $6, $7)", [req.body.content, req.body.rating, 0, req.body.movie_id, req.body.author_id, req.body.author, req.body.title]);
    let response = {
        success: "true"
    }
    res.json(response);
});


async function updateRating(id)
{
    
    try {
        const getRating = await streamDB.query("SELECT ROUND(AVG(rating), 2) AS rating_avg FROM reviews WHERE movie_id='" + id + "'");
        if (getRating == null)
        {
            await streamDB.query("UPDATE movies SET rating = " + 0 + " WHERE movie_id='" + id + "'");
            return;
        }
        await streamDB.query("UPDATE movies SET rating = " + getRating.rows[0].rating_avg + " WHERE movie_id='" + id + "'");
    }
    catch (err)
    {
        await streamDB.query("UPDATE movies SET rating = " + 0 + " WHERE movie_id='" + id + "'");
    }
    

    
}

app.post("/getinfo", async (req, res) => {

    await updateRating(req.body.id);
    const rating = await streamDB.query("SELECT rating FROM public.movies WHERE movie_id='" + req.body.id + "'");
    const mvdesc = await streamDB.query("SELECT \"desc\" FROM public.movies WHERE movie_id='" + req.body.id + "'");
    res.json({"rating": rating.rows[0], "descr": mvdesc.rows[0]});
});

app.post("/addlike", async (req, res) => {
    let likes = await streamDB.query("SELECT helpful from reviews WHERE rev_id='" + req.body.id + "'");
    await streamDB.query("UPDATE reviews SET helpful = '" + (likes.rows[0].helpful + 1) + "' WHERE rev_id='" + req.body.id + "'");
    await streamDB.query("UPDATE users SET likes = array_append(likes, " + req.body.id + ") WHERE username='" + req.body.user + "'")
    res.json({"liked": true})
    
    
});
app.post("/checklike", async (req, res) => {
    const likeFound = await streamDB.query("SELECT user_id FROM users WHERE '" + req.body.id + "' = ANY(likes)");
    if (likeFound.rowCount > 0)
    {
        res.json({"liked": true});
        return;
    }
    else
    {
        res.json({"liked": false})
    }
});
app.listen(port, () => {
    console.log('Server running on port ' + port);
});

