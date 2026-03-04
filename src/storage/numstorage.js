function Numstorage(){
    const Numbtn=()=>{
        const localValue=document.getElementById("city").value;
        if(localValue){
            localStorage.setItem("localData",localValue);
            document.getElementById("inputValue").innerText=localValue;
        }
        const sessionValue=document.getElementById("state").value;
        if(sessionValue){
            sessionStorage.setItem("sessionData",sessionValue);
            document.getElementById("sessionValue").innerText=sessionValue;
        }

    }
    return(
        <div>
            <label>City</label>
            <input type="text" id="city" placeholder="Enter Your City"/>
            <label>State</label>
            <input type="text" id="state" placeholder="Enter Your State"/>
            <button onClick={Numbtn}>Submit</button>
            <p>Local Storage:<span id="inputValue">{localStorage.getItem("localData")}</span></p>
            <p>sessionStorage:<span id="sessionValue">{sessionStorage.getItem("sessionData")}</span></p>
        </div>

    );
}
export default Numstorage;