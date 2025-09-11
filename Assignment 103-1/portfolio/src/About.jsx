export default function About(props){
    let {about1,about2,about3} = props;
  
    return(
          <div>
            <p> {about1}</p>
            <p>{about2} </p>
            <p>{about3} </p>
        </div>
    );
}