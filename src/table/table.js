import React from 'react';
import { MDBDataTable } from 'mdbreact';
import {FaEdit,FaTrash} from 'react-icons/fa';

const Table = () => {
  const data = {
    columns: [
      {
        label: 'ID',
        field: 'id',
      },
      {
        label: 'Name',
        field: 'name',
      },
      {
        label: 'Department',
        field: 'department',
      },
      {
        label: 'Course',
        field: 'course',
      },
      {
        label: 'Year',
        field: 'year',
      },
      {
        label: 'Age',
        field: 'age',
      },
      {
        label: 'University',
        field: 'university',
      },
      {
        label: 'Action',
        field: 'action',
      },
    ],
    rows: [
      {
        id:'1',
        name: 'Kalaimathi',
        course: 'M.Sc',
        department: 'CS',
        year: 'II',
        age: '22',
        university: 'MS University',
        action: (
          <>
          <FaEdit/>
          <FaTrash />
          
          
          </>
        ),
      },
      {
        id:'2',
        name: 'Devi',
        course: 'B.Sc',
        department: 'CS',
        year: 'III',
        age: '19',
        university: 'MS University',
        action: (
          <>
           <FaEdit/>
          <FaTrash />
          </>
        ),
      },
      {
        id:'3',
        name: 'Priya',
        course: 'B.Sc',
        department: 'Maths',
        year: 'III',
        age: '19',
        university: 'MS University',
        action: (
          <>
            <FaEdit/>
          <FaTrash />
          </>
        ),
      },
      {
        id:'4',
        name: 'Kanmani',
        course: 'M.Sc',
        department: 'Maths',
        year: 'II',
        age: '22',
        university: 'MS University',
        action: (
          <>
           <FaEdit/>
          <FaTrash />
          </>
        ),
      },
    ],
  };

  return (
    <div className="container mt-5">
      <MDBDataTable striped bordered small
      show entries={5}
   data={data} />
    </div>
  );
};

export default Table;