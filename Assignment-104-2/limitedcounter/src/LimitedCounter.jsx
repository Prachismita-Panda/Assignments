import { useState } from "react";

export default function LimitedCounter(){

    let[count,setcount] = useState(0);

    function increaseVal(){
        setcount(count+1);
       
        if (count==10){
            setcount(10);
           
        }
        
    }

    function decreaseVal(){
        setcount(count-1)
         if (count==0){
            setcount(0);
         }
        
    }

    return(
        <>
        <h1>{count}</h1>
        <button onClick={increaseVal}>Increase</button>
        <button onClick={decreaseVal}>Decrease</button>
        </>
    );
}