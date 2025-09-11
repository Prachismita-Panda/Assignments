export default function Book(){
    let book1 = "The God of Small Things ";
    let aut1 = "Arundhati Roy";

    let book2 = "Midnight's Children";
    let aut2 = "Salman Rushdie";

    let book3 = "Malgudi Days ";
    let aut3 = "R.K. Narayan";

    let book4 = "The White Tiger ";
    let aut4 = "Aravind Adiga";

    let book5 = " Gitanjali";
    let aut5 = "Rabindranath Tagore";


    return(
        <>
            <h1>{ book1}</h1>
            <p>{aut1} </p> 

            <h1>{ book2} </h1>
            <p>{aut2}</p>

            <h1>{ book3}</h1> 
            <p>{aut3}</p>

            <h1>{ book4}</h1>  
            <p>{aut4}</p> 

            <h1>{ book5}</h1> 
            <p>{aut5}</p>
        </>
    );

}