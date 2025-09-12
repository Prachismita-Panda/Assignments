import { useState } from "react";

export default function ToggleMessage(){
    let[message,setToggle] = useState("");
    
    
    function toggle(){
        
       
        setToggle("Hello World!");
        console.log(message);
     
        
        if(message == "Hello World!"){
            
            setToggle("Welcome to react");  
        }

        else if(message == "Welcome to react" ){
            setToggle("Hello World!");
            
        }

    }
    
    return(
        <>
            <h1>{message}</h1>
            <button onClick={toggle}>Toggle the message</button>
        </>
    );
}