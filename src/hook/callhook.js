import { useState,useCallback } from "react";
function Button({handleIncrement}){
    return(
<button onClick={handleIncrement}>increment</button>
    )
}
function Counts(){
    const[count,setCount]=useState(0);
    const  Increment =useCallback(()=>{
        setCount(count+1);
},[count])

    return(
        <>
        
        <h1>{count}</h1>
        <Button handleIncrement={Increment}/>
        </>
    )
}
export default Counts;