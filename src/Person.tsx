import { useState } from "react";

 interface Props{
    name:string;
    email:string;
    courses : string[];
    country :Country;
 }
// add enum as a type :)
export enum Country {
    Iran="Iran",
    Iran2 = "Tran2",
    Iran3 = "Iran3",
 }

 export const Person=(props:Props)=>{
    // const name = "parastoo";
    const [name, setName]= useState<string>("parastoo")
    // add new value
    setName("newName")

    return(
        <div>
            <h1>Name: {props.name}</h1>
            <h1>Email: </h1>
            {props.courses.map((c:string)=>(
                <h2>{c}</h2>
            ))}
            <h2>{props.country}</h2>
        </div>
    )  }