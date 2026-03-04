import image1 from '../img/robo.jpg';
import "../excer/toy.css";
function Toys(){
    return(
        <div className="card-container">
            <span className="pro">Sale</span>
            <img src={image1} alt=""  className=" img"width={100} height={100}/>
           <button className=" btn bottom-left">Age 2-4 yrs</button>
            <h3>Robo</h3>
            <h6>4.0</h6>
            <p> Rs. 500 </p>
        
        </div>

    )
}
export default Toys;