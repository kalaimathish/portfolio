function Storage(){
    const fname=document.getElementById('name');
    const email=document.getElementById('email');
    // const btn=document.getElementById('btn');
   
        const storgeBtn = ()=>{
            localStorage.setItem(fname,fname.value);
            localStorage.getItem(fname,fname.value);

            sessionStorage.setItem(email,email.value);
            sessionStorage.getItem(email,email.value);
  }

    return(
        <>
        <label>Name</label>
        <input type="text" id="name"/>
        <label>Email</label>
        <input type="email" id="email"/>
        <button onClick={storgeBtn}>Submit</button>
        </>
        

    );
}
export default Storage;