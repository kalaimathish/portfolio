import { Table } from "react-bootstrap";
function Table1(){
    return(
        <Table  striped bordered hover>
            <thead>
                <th>Name</th>
                <th>Department</th>
                <th>Course</th>
                <th>Year</th>
                <th>Age</th>
                <th>Univercity</th>
            </thead>
            <tbody>
                <tr>
                    <td>Kalaimathi</td>
                    <td>M.sc</td>
                    <td>Computer Science</td>
                    <td>II</td>
                    <td>22</td>
                    <td>M.S Univercity</td>
                </tr>
                <tr>
                    <td>Devi</td>
                    <td>B.sc</td>
                    <td>Computer Science</td>
                    <td>III</td>
                    <td>20</td>
                    <td>M.S Univercity</td>
                </tr>
                <tr>
                    <td>Priya</td>
                    <td>B.sc</td>
                    <td>Computer Science</td>
                    <td>I</td>
                    <td>19</td>
                    <td>M.S Univercity</td>
                </tr>
                <tr>
                    <td>Madhavi</td>
                    <td>M.A</td>
                    <td>English</td>
                    <td>III</td>
                    <td>21</td>
                    <td>M.S Univercity</td>
                </tr>
                <tr>
                    <td>Shanthi</td>
                    <td>B.Sc</td>
                    <td>Maths</td>
                    <td>II</td>
                    <td>20</td>
                    <td>M.S Univercity</td>
                </tr>
            </tbody>
        </Table>

    )
}
export default Table1;