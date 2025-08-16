 interface Props{
    name:string;
    email:string;
    courses : string[];

 }
 export const Person=(props:Props)=>{
    const name = "parastoo";
    return(
        <div>
            <h1>Name: {props.name}</h1>
            <h1>Email: </h1>
            {props.courses.map((c:string)=>(
                <h2>{c}</h2>
            ))}
        </div>
    )
 }