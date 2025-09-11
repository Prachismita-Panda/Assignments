export default function Header(props){
    let name =props.name;
    let header = props.header
    return(
        <>
            <h1>{name}</h1>
            <h3>{header}</h3>
        </>
       
    );
}