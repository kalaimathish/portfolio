import { useState, useEffect } from "react";
import { Button } from "react-bootstrap";
import { EditText } from "react-edit-text";
function Datafetch() {
  const [data, setData] = useState([]);
  const[newTittle,setNewTittle]=useState("");
  const[newURL,setNewURL]=useState("");
  const[newThumbnailurl,setNewThumbnailurl]=useState("");
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/photos")
    .then((resp) => resp.json())
    .then((data) => setData(data));
  }, []);
  return (
    <>
      <div>
        <table border={1}>
          <tr>
            <th>Id</th>
            <th>Tittle</th>
            <th>URL</th>
            <th>ThumbnailURL</th>
            <th>Action</th>
          </tr>
        {data.map((value) =>(
          <tr key={value.Id}>
          <td>{value.id}</td>
          <td>{value.title}</td>
          <td><EditText value={value.url}/></td>
          <td>{value.thumbnailUrl}</td>
          <td><Button className="btn-primary">Update</Button><Button className="btn-danger">Delete</Button></td>
          </tr>          
)
)}
<tfoot>
  
</tfoot>
</table>
      </div>
    </>
  );
}

export default Datafetch;
