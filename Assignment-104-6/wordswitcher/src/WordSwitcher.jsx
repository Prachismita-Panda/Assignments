import { useState } from "react";

export default function WordSwitcher(){

    const[mssg,setMssg] = useState("React");

    function  switchWord(){

        if(mssg == "React"){
            setMssg("JavaScript");
        }
        else if(mssg == "JavaScript"){
            setMssg("HTML");
        }
        else if(mssg == "HTML"){
            setMssg("React");
        }
    }
    return(
        <>
            <h1>{mssg}</h1>
            <button onClick={switchWord}>Switch</button>
        </>
    );
}