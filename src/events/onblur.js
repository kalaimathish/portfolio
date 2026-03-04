import { useState } from "react";
function Checknum(){
    const[error, setError]=useState(false);

    return(
        <div>
<label>Enter Your text: </label>
 <input type="text" placeholder="enter something......"
 onFocus={()=>setError(false)}
 onBlur={()=>setError(true)}/>
 {error?
    <span style={{color:"red"}} >Error</span>
    :""}

 </div>
  ); 
}
export default Checknum;
 