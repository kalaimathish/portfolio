function Storages(){
    
        const storgeBtn = ()=>{
            const localValue =document.getElementById("name").value;
            if(localValue){
                localStorage.setItem("localData",localValue);
                document.getElementById("localInput").innerText=localValue;

            };
            const sessionValue =document.getElementById("email").value;
            if(sessionValue){
                sessionStorage.setItem("sessionData",sessionValue);
                document.getElementById("sessionInput").innerText=sessionValue;

            };
  }

    return(
        <>
        <label>Name</label>
        <input type="text" id="name"/>
        <label>Email</label>
        <input type="email" id="email"/>
        <button onClick={storgeBtn}>Submit</button>
        <p>LocalStorage:<span id="localInput">{localStorage.getItem("localData")}||"N/A"</span></p>
        <p>LocalStorage:<span id="sessionInput">{sessionStorage.getItem("SessionData")}||"N/A"</span></p>
        </>
        

    );
}
export default Storages;