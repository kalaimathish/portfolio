import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
function LoginPage() {
  const navigate=useNavigate();
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [error, SetError] = useState({});
  const[isSubmit,SetIsSubmit]=useState(false);
  useEffect(()=>{
    if(Object.keys(error).length===0){
      SetIsSubmit(true);
    }
  },[error]);

const submit=(e)=>{
  SetError(validate(e));
  if(isSubmit && user !=="" && password!=="" ){
  var loginname=JSON.parse(sessionStorage.getItem('userdetails'));
  var getname=loginname.find(
    ({name,password}) => name === user && password === password 
  );

if(getname !== undefined){
  sessionStorage.setItem("name" ,user ,"password" , password);
  navigate('/maintable');
}
else if( user !== undefined && password !== undefined ){
    setUser ("");
    alert("user name does not matched");
    setPassword("");
    alert("Password does not matched");
  }
  }
};

    const validate = () => {
    let error = {};
    if (user === "") {
      error.username = "Name is required";
    } if (password === "") {
      error.password = "Password is required";
    }
    return error;
      }
      const validation=(e)=>{
        SetError(validate1(e));
      }

    const validate1 =(e) =>{
    let name = e.target.name;
    let error={};
    switch (name){
      case 'user':
        if (e.targert.value === "") {
          alert('the name is must');
          error.username = "pls enter your name";
        } 
        else if (e.targert.value.length < 5) {
          error.username = " username should be  at least 5 characters";
        }
        break;
      case 'password':
        if (e.target.value === "") {
          error.password = "pls enter your Password";
        } 
        else if (e.target.value.length < 5) {
          error.password = "username should be  at least 5 characters";
        } 
        else if (e.target.value.length > 8) {
          error.password = "username should be  at least 8 characters";
        }
        break;
        default:
      }
      return error;

      }
      useEffect(() => {
          var userDetails = [
            {
              Id: 1,
              Name: 'kalaimathi',
              Password: 'kalai1995'
            },
            {
              Id: 2,
              Name: 'Ganesan',
              Password: 'ganesh1989'
            },
            {
              Id: 3,
              Name: 'ishika',
              Password: 'ishika2020'
            },
            {
              Id: 4,
              Name: 'ishanya',
              Password: 'ishanya2023'
            },
          ];
          sessionStorage.setItem("userdetails",JSON.stringify(userDetails));
      });

      return (
          <div className="Loginpage">
            <h1>Login Form</h1>
            <form>
              <div className="text">
                <input type="text" value={user} id="username" name="user" className="text_input" placeholder="Enter Your Name" onChange={(e) => setUser(e.target.value)} onBlur={validation}></input>
                <div id="err-mess"></div>
                <span style={{ color: "red" }}>{error.username}</span>
              </div>
              <div className="text">
                <input type="password" value={password} id="password" name="password" className="text_input" placeholder="Enter your Password" onChange={(e) => setPassword(e.target.value)} onBlur={validation}></input>
                <div id="err-mess"></div>
                <span style={{ color: "red" }}>{error.password}</span>
              </div>
              <div>
                <button type="button" className="btn" onClick={submit}>Submit</button>
              </div>
            </form>
          </div>
        );
  }
    export default LoginPage;
