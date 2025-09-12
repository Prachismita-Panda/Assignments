import { useState } from "react";

export default function ResetCounter(){
    const[count,setCount] = useState(0);

    function increaseVal(){
        setCount(count+1);
    }

    function decreaseVal(){
        setCount(count-1);
    }

    function resetVal(){
        setCount(0);
    }

    return(
        <>
        <h1>{count}</h1>
        <button onClick={increaseVal}>Increase</button>
        <button onClick={decreaseVal}>Decrease</button>
        <button onClick={resetVal}>Reset</button>
        
        </>
    );
}

