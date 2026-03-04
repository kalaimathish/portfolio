 import {useState,createContext, useContext } from "react";
const textContext= createContext();
function MyCompon(){
    const [text,setText]=useState("ishii");
   
    
    return(
        <>
        <textContext.Provider value={text}>
        <h1>{ `My first component ${text}!` }</h1>
        <MyCompon1/>
        </textContext.Provider>
        </>
    );
}
function MyCompon1(){
    return(
        <>
        <h1> My second component </h1>
        <MyCompon2 />
        </>
    );
}
function MyCompon2(){
    return(
        <>
        <h1> My third component </h1>
        <MyCompon3  />

        </>
    );
}
function MyCompon3(){
    const text=useContext(textContext);
    
    return(
        <>
        
        <h1  >My fourth component </h1>
        <h2>{`my little  ${text} angel`} </h2>

        </>
    );
}
export default MyCompon;