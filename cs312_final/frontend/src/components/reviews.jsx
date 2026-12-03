import {useState, useEffect} from 'react';
import axios from 'axios'
function MovieReviews(props)
{

    function GetStars(score)
    {
        switch (score) {
            case '1':
                return (
                    <div className='reviewRating'>
                    <span className='starFilled'>★</span>
                    <span className='starEmpty'>☆</span>
                    <span className='starEmpty'>☆</span>
                    <span className='starEmpty'>☆</span>
                    <span className='starEmpty'>☆</span>
                    </div>
                );
            case '2':
                return (
                    <div className='reviewRating'>
                    <span className='starFilled'>★</span>
                    <span className='starFilled'>★</span>
                    <span className='starEmpty'>☆</span>
                    <span className='starEmpty'>☆</span>
                    <span className='starEmpty'>☆</span>

                </div>
                );
            case '3':
                return (
                    <div className='reviewRating'>
                    <span className='starFilled'>★</span>
                    <span className='starFilled'>★</span>
                    <span className='starFilled'>★</span>
                    <span className='starEmpty'>☆</span>
                    <span className='starEmpty'>☆</span>

                </div>
                );
            case '4':
                return (
                    <div className='reviewRating'>
                    <span className='starFilled'>★</span>
                    <span className='starFilled'>★</span>
                    <span className='starFilled'>★</span>
                    <span className='starFilled'>★</span>
                    <span className='starEmpty'>☆</span>
                </div>
                );
            case '5':
                return (
                    <div className='reviewRating'>
                    <span className='starFilled'>★</span>
                    <span className='starFilled'>★</span>
                    <span className='starFilled'>★</span>
                    <span className='starFilled'>★</span>
                    <span className='starFilled'>★</span>

                </div>
                );
        }
    }
    

    const [revs, setRev] = useState()
    const thisMovie = {
        movID: props.id
    }
    useEffect(() => {
        axios.post("http://localhost:8000/getreviews", thisMovie).then((res) => {
            let reviewsjson = res.data;
            setRev(reviewsjson);
            
        })
    }, []);



    const sortedReviews = [...(revs ?? [])].sort((a, b) => {
        switch (props.sortBy) {
            case "ratingAsc":
                return a.rating - b.rating;
            case "ratingDesc":
                return b.rating - a.rating;
            case "likesHigh":
                return (b.helpful ?? 0) - (a.helpful ?? 0);
            case "likesLow":
                return (a.helpful ?? 0) - (b.helpful ?? 0);
            default:
                return 0;
        }
    });
    console.log(props.user)
    return (
        <div>
            {(typeof revs === 'undefined') ? (
                <p>Getting Reviews...</p>
            ) : sortedReviews.length === 0 ? (
                <p>No reviews yet. Be the first to review this movie!</p>
            ) : (
                sortedReviews.map(review =>
                    <div id='review'>
                    <div id='reviewTop'>
                    <h2 id='reviewAuthor'>{review.author}</h2>
                    <h2 id="reviewTitle">{review.title}</h2>
                    {GetStars(review.rating)}
                    </div>
                    <div id='reviewBottom'>
                    <p id='reviewPG'>{review.content}</p>
                    </div>
                    <div id='reviewLikes'>
                        
                    <p id='likeCount'>{review.helpful} found this review helpful</p>
                    {(props.user === null) ? (
                        <p id='likeCount'>Sign in to like this review</p>
                    ) : (
                        <LikeButton id={review.rev_id} user={props.user}/>
                        //<button id="likeRev" type="button" onClick={() => addLike(review.rev_id)}>Like</button>
                    )}
                    

                    </div>
                </div>
                )
            )}
        </div>
    );


}
function LikeButton(props)
{
    const [liked, setLiked] = useState();
    useEffect(() => {
        axios.post("http://localhost:8000/checklike", {user: props.user, id: props.id}).then ( ({ data }) =>

            setLiked(data.liked)
            
        )
    }, []);
    function addLike(id)
    {
        const info = {
            id: id,
            user: props.user
        }
        axios.post("http://localhost:8000/addlike", info).then ( ({ data }) =>
            setLiked(data.liked)
        )
    }

    return (
        <button id="likeRev" disabled={liked} type="button" onClick={() => addLike(props.id)}>Like</button>
    )
}


export default MovieReviews;
