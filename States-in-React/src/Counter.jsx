import { useState } from "react";

function init(){
    return Math.floor(Math.random()*10);
}

export default function Counter(){
    let [count, setCount] = useState(init);
    let incCount = () => {
        setCount((currCount)=>{
            return currCount + 1;
        });
    }

    return(
        <div>
            <h3>Count={count}</h3>
            <button onClick={incCount}>Increase count</button>
        </div>
    )
}