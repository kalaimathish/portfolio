import { useState, useEffect } from "react";

function Effectfetch() {
  const [data, setData] = useState([]);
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
          </tr>
        {data.map((value) =>(
          <tr key={value.Id}>
          <td>{value.id}</td>
          <td>{value.title}</td>
          <td>{value.url}</td>
          <td>{value.thumbnailUrl}</td>
          
          </tr>
          
)
)}
</table>
      </div>
    </>
  );
}

export default Effectfetch;
