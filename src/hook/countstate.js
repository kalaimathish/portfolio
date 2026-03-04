import { useState } from "react";

function Coun(){
    const[text, setText]=useState("");
    
    return(
<div>
    {/* <h2>Counter: {count}</h2>
    <button onClick={() => setCount(count +1)}>Increment</button>
    <button onClick={()=> setCount(count -1)}>decrement</button>
    <button onClick={()=> setCount(0) }>Reset</button> */
    }
    
     <label>Enter your Text:{text}</label>
    <input type="text" value={text} 
    onChange={(e)=>setText(e.target.value)}
    ></input>
    <button onClick={()=>setText("")}>clear</button> 
   



</div>
    );
}
export default Coun;