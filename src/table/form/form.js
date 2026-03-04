import { useState } from "react"
function SimpleValidation(){
    const[input, setInputs]=useState({ email:'@gmail.com', phone:'+91'});
    function handleSubmit(e){
        e.preventDefault();
        console.log("form submited");
        console.log('current state',input);
    }
    function handleChange(e){
        const name=e.target.name;
        const value=e.target.value;
        setInputs((previousState)=>{return {...previousState,[name]:value}})
    }

return(
<>
<form onClick={handleSubmit}>
    <h1>Logiin Page</h1>
   <label>Username:<input type="text" name="Name" onChange={handleChange} value={input.Name} placeholder="Enter Your Name" /></label> <br/>
   <label>Password:<input type="password" name="password" onChange={handleChange} value={input.email} placeholder="Enter Your Password" /></label><br/>
   <label>Email:<input type="email" name="email" onChange={handleChange} value={input.email} placeholder="Enter Your Email" /></label><br/>
   <label>Age:<input type="number" name="age" onChange={handleChange} value={input.age} placeholder="Enter Your Age" /></label><br/>
   <label>Phone:<input type="number" name="phone" onChange={handleChange}value={input.phone} placeholder="Enter Your Phonenumber" /></label><br/>
   <label>Gender:<select  name="gender" onChange={handleChange} value={input.gender}>
   <option value="">Select</option>
   <option value="Male">Male</option>
   <option value="Female">Female</option>
   <option value="Others">Others</option>
   
   </select></label><br/>
   <button type="submit">Submit</button>
    </form></>
)
}
export default SimpleValidation;