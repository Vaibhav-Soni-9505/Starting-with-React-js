import { useState } from "react"

export default function LikeButton(){
    let [isLiked,setisLiked] = useState(false);
    let [clicks,setClicks] = useState(0);

    function toogleLike(){
        setisLiked(!isLiked);
        setClicks(clicks+1);
    }

    let likeStyle = {color:"red"};

    return(
        <div>
            <h1>clicks={clicks}</h1>
            <h1 onClick={toogleLike}>{isLiked ? <i className="ri-heart-fill" style={likeStyle}></i> : <i className="ri-heart-line"></i>}</h1>
        </div>
    )
}