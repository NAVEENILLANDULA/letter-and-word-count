import { useState } from "react";

function WordAndLetterCount(){

    const[word,setWord]=useState(0)
    const[Letter,setLetter]=useState(0);


    const onHandleCount=(event)=>{
        let s=event.target.value;
        setLetter(s.length)

        let str=s.split(" ");
        setWord(str.length);    

    }

    return(
        <div className="container">
            <input 
                type="text"
                className="inputBox"
                placeholder="Type something..."
                onChange={onHandleCount}
            />

            <h2 className="countText">Words: {word}</h2>
            <h2 className="countText">Letters: {Letter}</h2>
        </div>
    )
}


export default WordAndLetterCount;

