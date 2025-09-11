import About from "./About";
import Header from "./Header";
import Skills from "./Skills";

export default function Portfolio(){
    return(
        <>
            <Header name = "Prachismita Panda"  header = "Aspiring Web developer"/>
            <About about1 = "I'm a student at GMU,Sambalpur pursuing IST." about2 = "I'm skilled in Languages like C and Java Script." about3 = "Also learning web developement from geecoding institute."/>
            <Skills skill1 = "Html" skill2 = "CSS" skill3 = "Java Script"/>
        </>
       
    );
}