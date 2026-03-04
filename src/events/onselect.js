import { useState } from "react";
function MySelecteve(){
    const [selectedText, setSelectedText]=useState("");

    return(
<div>
    <label>Enter Your Text:{selectedText}</label>
    <input type="text"
    value={selectedText}
    onChange={(e)=>setSelectedText(e.target.value)}></input>
    <button onClick={()=> setSelectedText("")}> click</button>

</div>
    );
}
export default MySelecteve;