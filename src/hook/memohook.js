import { useMemo, useState } from "react";
function ExpensiveCompo({number}){
    const Squarenumber=useMemo(()=>{
        return number * number;
},[number]);
return <p>{Squarenumber}</p>;
}
function MemCount(){
    const[count,setCount]=useState(0);
    const[number,setNumber]=useState(2);
    return(
        <div>
            <h1>Count:{count}</h1>
            <button onClick={() => setCount(count+1)}>increment</button>
            <br></br>
            <input type="number"
            value={number}
            onChange={(e)=> setNumber(parseInt(e.target.value))}/>
            <ExpensiveCompo number={number}/>
        </div>
    )
}
export default MemCount;