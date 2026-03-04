import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [error, SetError] = useState({});
  const [isSubmit, SetIsSubmit] = useState(false);

  useEffect(() => {
    if (Object.keys(error).length === 0 && user !== "" && password !== "") {
      SetIsSubmit(true);
    }
  }, [error, user, password]);

  const submit = (e) => {
    e.preventDefault();
    SetError(validate());

    if (isSubmit && user !== "" && password !== "") {
      const loginname = JSON.parse(sessionStorage.getItem("userdetails"));
      const getname = loginname.find(
        (item) => user === item.Name && password === item.Password
      );

      if (getname !== undefined) {
        sessionStorage.setItem("name", user);
        sessionStorage.setItem("password", password); 
        navigate("/maintable");
      } else {
        alert("Username or Password is incorrect");
        setUser("");
        setPassword("");
      }
    }
  };

  const validate = () => {
    let error = {};
    if (user === "") {
      error.username = "Name is required";
    }

    if (password === "") {
      error.password = "Password is required";
    }

    return error;
  };

  const validation = (e) => {
    SetError(validate1(e));
  };

  const validate1 = (e) => {
    let fieldName = e.target.name;
    let value = e.target.value;
    let error = {};

    switch (fieldName) {
      case "user":
        if (value === "") {
          alert("The name is required");
          error.username = "Please enter your name";
        } else if (value.length < 5) {
          error.username = "Username should be at least 5 characters";
        }
        break;

      case "password":
        if (value === "") {
          error.password = "Please enter your password";
        } else if (value.length < 5) {
          error.password = "Password should be at least 5 characters";
        } else if (value.length > 8) {
          error.password = "Password should not exceed 8 characters";
        }
        break;

      default:
        break;
    }

    return error;
  };

  useEffect(() => {
    const userDetails = [
      {
        Id: 1,
        Name: "kalaimathi",
        Password: "kalai1995",
        Department: "cs",
        Year: 3,
      },
      {
        Id: 2,
        Name: "Ganesan",
        Password: "ganesh1989",
        Department: "DCE",
        Year: 2,
      },
      {
        Id: 3,
        Name: "ishika",
        Password: "ishika2020",
        Department:"Maths",
        Year: 1,
      },
      {
        Id: 4,
        Name: "ishanya",
        Password: "ishanya2023",
        Department:"Science",
        Year: 3,
      },
    ];
    sessionStorage.setItem("userdetails", JSON.stringify(userDetails));
  }, []);

  return (
    <div className="Loginpage">
      <h1>Login Form</h1>
      <form>
        <div className="text">
          <input
            type="text"
            value={user}
            id="username"
            name="user"
            className="text_input"
            placeholder="Enter Your Name"
            onChange={(e) => setUser(e.target.value)}
            onBlur={validation}
          />
          <div id="err-mess"></div>
          <span style={{ color: "red" }}>{error.username}</span>
        </div>
        <div className="text">
          <input
            type="password"
            value={password}
            id="password"
            name="password"
            className="text_input"
            placeholder="Enter your Password"
            onChange={(e) => setPassword(e.target.value)}
            onBlur={validation}
          />
          <div id="err-mess"></div>
          <span style={{ color: "red" }}>{error.password}</span>
        </div>
        <div>
          <button type="button" className="btn" onClick={submit}>
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

export default LoginPage;