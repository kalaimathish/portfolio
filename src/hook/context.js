 
import { useState, createContext, useContext } from "react";

const textContext = createContext();  

function MyCompo() {
  const [text, setText] = useState("light");

  
  const handleText = () => {
    setText(prevText => (prevText === "light" ? "dark" : "light"));
  };

  return (
    <textContext.Provider value={text}> 
    <button onClick={handleText}>Click</button>
      <h1>{`My first component`}</h1>
      
      <MyCompo1 />
    </textContext.Provider>
  );
}

function MyCompo1() {
  return (
    <>
      <h1>My second component</h1>
      <MyCompo2 />
    </>
  );
}

function MyCompo2() {
  return (
    <>
      <h1>My third component</h1>
      <MyCompo3 />
    </>
  );
}

function MyCompo3() {
  const text = useContext(textContext);

  const textStyle = {
    backgroundColor: text === "light" ? "white" : "black",
    color: text === "light" ? "black" : "white",
  };

  return (
    <>
      <h1 >My fourth component</h1>
      <h2 style={textStyle}>{`My little angel`}</h2>
    </>
  );
}

export default MyCompo;
