import React, { useState, useEffect } from 'react';
import { MDBDataTable } from 'mdbreact';
import { FaEdit, FaTrash } from 'react-icons/fa';
import { Modal } from 'react-bootstrap';
import { confirm } from 'react-confirm-box';
import {useNavigate} from 'react-router-dom';

function MainTable() {
    //navigate
    const navigate=useNavigate();
    // session storage
    const [userDetails, setUserDetails] = useState([]);
    // edit,view
    const [Id, setID] = useState("");
    const [name, setName] = useState("");
    const [department, setDepartment] = useState("");
    const [year, setYear] = useState("");
    // modal popup state
    const [show, setShow] = useState(false);
     // add  
    // const [userAddDetails, setUserAddDetails] = useState([]);
    const [addid, setAddID] = useState("");
    const [addname, setAddName] = useState("");
    const [adddepartment, setAddDepartment] = useState("");
    const [addyear, setAddYear] = useState("");
    // modal popup state
    const [addshow, setAddShow] = useState(false);


    useEffect(() => {
        const data = JSON.parse(sessionStorage.getItem('userdetails')) || [];
        console.log("Loaded userDetails from session:", data);
        setUserDetails(data);
      }, []);
      

    const handleEdit = (value) => {
        setID(value.Id);
        setName(value.Name);
        setDepartment(value.Department);
        setYear(value.Year);
        setShow(true);
    };
    const handleadd=()=>{
        setAddShow(true);
    }
    const handleapi=()=>{
        navigate('/Datafetch');

    }
    //add button (curd create)
    const handleAddDetail = () =>
         {const add={
        Id:addid,
        Name: addname,
        Department: adddepartment,
        Year: addyear,
    };
    const userAddDetails =[...userDetails,add];
    setUserDetails(userAddDetails);
    sessionStorage.setItem("userdetails",JSON.stringify(userAddDetails));
        setAddShow(false);
           setAddID("");
        setAddName("");
        setAddDepartment("");
        setAddYear("");
    };
// savechanges button 
    const handleUpdate = () => {
        const updateDetails=userDetails.map((user)=>
            user.Id === Id ? {...user,Name: name, Department: department, Year: year} :user);
        setUserDetails(updateDetails);
        sessionStorage.setItem('userdetails', JSON.stringify(updateDetails));
        setShow(false);
        };

    const handleDelete = async(value) => {
        const result= await confirm('Are you sure you want delete the data');
        if(result){
        const updateDetails=userDetails.filter((user)=>user.Id !== value.Id);
        setUserDetails(updateDetails);
        sessionStorage.setItem('userdetails', JSON.stringify(updateDetails));
        }
    };

    const data = {
        columns: [
            { label: 'ID', field: 'Id' },
            { label: 'Name', field: 'Name' },
            { label: 'Department', field: 'Department' },
            { label: 'Year', field: 'Year' },
            { label: 'Action', field: 'action' },
        ],
        rows: userDetails.map((value) => ({
            Id: value.Id,
            Name: value.Name,
            Department: value.Department,
            Year: value.Year,
            action: (
                <div key={value.Id}>
                    <FaEdit onClick={() => handleEdit(value)}/>
                    <FaTrash onClick={() => handleDelete(value)}/>
                </div>
            ),
        }))
    }

    return (
        <>
        <div className=" container mt-5 d-flex justify-content-between mb-3">
            {/* add modal  */}
        <button className="btn btn-primary me-2" onClick={handleadd} >ADD</button>
         <button className="btn btn-info " onClick={handleapi} >API</button>
         </div>
         <MDBDataTable striped bordered small entries={5} entriesOptions={[5]} data={data} />
        <Modal show={addshow} onHide={() => setAddShow(false)}>
            <Modal.Header closeButton>
                <Modal.Title> Add Detail</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <form>
                    <table><tbody>
                        <tr><th>AddID</th><td><input type='text' value={addid} onChange={(e)=>setAddID(e.target.value)}  /></td></tr>
                        <tr><th>AddName</th><td><input type='text' value={addname} onChange={(e) => setAddName(e.target.value)} /></td></tr>
                        <tr><th>AddDepartment</th><td><input type='text' value={adddepartment} onChange={(e) => setAddDepartment(e.target.value)} /></td></tr>
                        <tr><th>AddYear</th><td><input type='text' value={addyear} onChange={(e) => setAddYear(e.target.value)} /></td></tr>
                    </tbody></table>
                </form>
            </Modal.Body>
            <Modal.Footer>
                <button className="btn btn-secondary" onClick={() => setAddShow(false)}>Close</button>
                <button className="btn btn-primary" onClick={handleAddDetail}>Add</button>
            </Modal.Footer>
        </Modal>
   
        {/* edit modal */}
        
            <Modal show={show} onHide={() => setShow(false)}>
                <Modal.Header closeButton>
                    <Modal.Title> Detail</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <form>
                        <table><tbody>
                            <tr><th>ID</th><td><input type='text' value={Id} readOnly /></td></tr>
                            <tr><th>Name</th><td><input type='text' value={name} onChange={(e) => setName(e.target.value)} /></td></tr>
                            <tr><th>Department</th><td><input type='text' value={department} onChange={(e) => setDepartment(e.target.value)} /></td></tr>
                            <tr><th>Year</th><td><input type='text' value={year} onChange={(e) => setYear(e.target.value)} /></td></tr>
                        </tbody></table>
                    </form>
                </Modal.Body>
                <Modal.Footer>
                    <button className="btn btn-secondary" onClick={() => setShow(false)}>Close</button>
                    <button className="btn btn-primary" onClick={handleUpdate}>Save Changes</button>
                </Modal.Footer>
            </Modal>
        
        </>
    );
}

export default MainTable;
