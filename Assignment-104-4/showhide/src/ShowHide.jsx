import { useState } from "react";

export default function ShowHide(){
    const[para,setChange] = useState("")

    function showPara(){
        if( para == ""){
            setChange("The worn leather armchair, a relic from his grandfather’s study, creaked under his weight as he settled in. Dust motes danced in the lone sunbeam that pierced through the heavy curtains, illuminating the room's chaotic state. A forgotten coffee mug, its contents long since cold and calcified, sat beside a towering stack of books, their pages yellowed with age. He reached for a book at random, the cover soft with years of handling, and opened it to a page where a dried, pressed flower lay like a secret between the chapters. He ran a thumb over its brittle petals, and a faint, sweet smell, like old memories and distant summers, rose from the page.");
        }
        else{
            setChange( "");
        }
        
    }

    return(
        <>
            <h1>{para}</h1>
            <button onClick={showPara}>Show/Hide</button>
        </>
        
    );
}