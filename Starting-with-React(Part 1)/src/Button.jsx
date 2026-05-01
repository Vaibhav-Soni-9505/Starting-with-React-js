function handleClick(){
    console.log("hello");
    
}

function handleMouseOver(){
    console.log("hiii!");
    
}

function handleDblClick(){
    console.log("Double Clicked");
    
}

export default function Button(){
    return(
        <div>
            <button onClick={handleClick}>Click me</button>
            <p onMouseOver={handleMouseOver}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates ipsa id et alias dolore eius adipisci, vel saepe soluta.</p>
            <button onDoubleClick={handleDblClick}>Double click me</button>
        </div>
    )
}