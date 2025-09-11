export default function Book(props){
    return(
        <>
            <h1>{props.book}</h1>
            <h3>{props.author}</h3>
        </>
    );
}