export default function Skills(props){
    let {skill1,skill2,skill3} = props;
    
    return(
           <ul>
            <li>{skill1}</li>
            <li>{skill2}</li>
            <li>{skill3}</li>
        </ul>
    );
}