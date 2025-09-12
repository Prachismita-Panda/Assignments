import { useState } from "react";

export default function VotingApp(){
    const[count1,setCount1] = useState(0);
    const[count2,setCount2] = useState(0);

    function voteA(){
        setCount1(count1+1);
        console.log(count1);

    }

    function voteB(){
        setCount2(count2+1);
         console.log(count2);
    }

    

    return(
        <>
            <button  onClick={voteA}>Vote for A</button>
            <button onClick={voteB}>Vote for B</button><br/>
            <h3>Result for candidate A: {count1}</h3> 
            <h3>Result for candidate B: {count2}</h3>
            
          
        </>
    );
}