function handleFormSubmit(e){
    e.preventDefault();
    console.log(`Hello ${e.target.msg.value}`);
}


export default function Form(){
    return(
        <form action="/" onSubmit={handleFormSubmit}>
            <input name="msg" type="text" placeholder="type something"/>
            <button>Submit</button>
        </form>
    )
} 