 
//  import Mainsite from "./ecommerce/main";
// import Tablelayout from "./table/table_layout";
// import LoginPage from "./table/testlog";
// import Table from "./table/table";
// import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
// import MainTable from "./table/maintable";
// import Datafetch from "./hook/fetch";

import Main from "./portfolio/main";

function App(){
  return(
    <>
    {/* <Tablelayout/>
    <Mainsite/> */}
    <Main/>

  {/* <Router>
      <Routes>
        <Route exact path="/" element={<LoginPage/>}></Route> 
        <Route  path="/table" element={<Table/>}></Route>
       <Route  path="/maintable" element={<MainTable/>}></Route>
       <Route path="/datafetch" element={<Datafetch/>}></Route>
      </Routes>
    </Router>  */}

    </>
  )
}
export default App;