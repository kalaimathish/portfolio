import image1 from '../img/ice7.jpg';
import image2 from '../img/ice8.jpg';
import image3 from '../img/ice9.jpg';
import "../excer/cards.css";
const UserData=[
    {
        name:"Cone IceCream",
        flavor:"Chocolate Flavour ",
        price:"100 rs",
        flavours:["vennila" ,"stawbery","Bluepery","Pista","Mango"],
        online:false,
        profile:image1,
    },
    {
        name:"Cone IceCream",
        flavor:"Pista Flavour ",
        price:"100 rs",
        flavours:["vennila" ,"stawbery","Bluepery","Chocolate","Mango"],
        online:false,
        profile:image2,
    },
    {
        name:"Cone IceCream",
        flavor:"Stawbery Flavour ",
        price:"100 rs",
        flavours:["vennila" ,"Chocolate","Bluepery","Pista","Mango"],
        online:false,
        profile:image3,
    },
    
];

function User(props){
    return(
<div className="card-container">
 <span className={props.online? "pro online": "pro offline"}>{props.online ? "ONLINE": "Offline"}</span>
 <img src={props.profile} className='img' alt='' ></img>
 <h4>{props.name}</h4>
 <h5>{props.flavor}</h5>
 <p>{props.price}</p>
 <div className='buttons'>
<button className='primary '>addtoCart</button>
<button className='primary outline'>buy</button>
 </div>
 <div className='flav'>
    <h6>Flavours</h6>
    <ul>
       {props.flavours.map((flavour,index)=>(
        <li key={index}>{flavour}</li>
       ))}
    </ul>

 </div>
</div>
    );
}
const UserCard =()=>{
    return(
        <>
        {UserData.map((user,index)=>(
            <User key={index} name={user.name} flavor={user.flavor}
            price={user.price} flavours={user.flavours}
             online={user.online} profile={user.profile}/>
        ))}
        </>
    );
};
export default UserCard;
{/* <User name="Cone IceCream" flavor="Chocolate Flavour "
     price="100 rs" flavours={["vennila" ,"stawbery","Bluepery","Pista","Mango"]}
      online={false} profile={image1}/> */}