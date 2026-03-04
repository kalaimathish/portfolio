// import React, { useContext, useState,useRef } from 'react';
// import '../navbar/navbar.css';
// import logo from '../components/Assets/logo.png';
// import cart_icon from '../components/Assets/cart_icon.png';
// import { Link } from 'react-router-dom';
// import { ShopContext } from '../context/ShopContext';
// import nav_dropdown from '../components/Assets/dropdown_icon.png'
// function NavbarMain () {
//    const[menu,setMenu]= useState("shop");
//    const {geTotalCartItems}=useContext(ShopContext);
//    const menuRef=useRef();
//    const dropdown_toggle=(e)=>{
//     menuRef.current.classList.toggle('nav-menu-visible');
//     e.target.classList.toggle('open');

//    }

//   return (
//     <div className='nav'> 
//     <div className='nav-logo'>
//         <img src={logo} alt=''></img>
//         <p>Shopper</p>
//         </div>
//         <img className='nav-dropdown' onClick={dropdown_toggle} src={nav_dropdown} alt=''/>
//         <ul ref={menuRef} className='nav-menu'>
//             <li onClick={()=> {setMenu("shop")}}><Link style={{textDecoration:'none'}} to='/'>Shop</Link>{menu==="shop"?<hr/> :<></>} </li>
//             <li onClick={()=> {setMenu("mens")}}><Link style={{textDecoration:'none'}} to='/mens'>Men</Link> {menu==="mens"?<hr/> :<></>}</li>
//             <li onClick={()=> {setMenu("womens")}}><Link style={{textDecoration:'none'}} to='/womens'>Women</Link> {menu==="womens"?<hr/> :<></>}</li>
//             <li onClick={()=> {setMenu("kids")}}><Link style={{textDecoration:'none'}} to='/kids'>Kids</Link> {menu==="kids"?<hr/> :<></>}</li>
//         </ul>
// <div className='nav-login-cart'>
//     <Link to='/login'><button>Login</button></Link>
//    <Link to='/cart'><img src={cart_icon} alt=''/></Link> 
//     <div className='nav-cart-count'>{geTotalCartItems()}</div>

// </div>
    
//     </div>
//   )
// }
// export default NavbarMain;
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import logo from '../components/Assets/logo.png';
import cart_icon from '../components/Assets/cart_icon.png';

function NavbarMain() {
  const { geTotalCartItems } = useContext(ShopContext);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light px-4">
      <Link className="navbar-brand d-flex align-items-center" to="/">
        <img src={logo} alt="Logo" width="40" className="me-2" />
        <span>Shopper</span>
      </Link>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNavDropdown"
        aria-controls="navbarNavDropdown"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNavDropdown">
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
          <li className="nav-item">
            <Link className="nav-link" to="/">Shop</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/mens">Men</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/womens">Women</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/kids">Kids</Link>
          </li>
        </ul>

        <div className="d-flex align-items-center">
          <Link to="/login">
            <button className="btn btn-outline-primary me-3">Login</button>
          </Link>
          <Link to="/cart" className="position-relative">
            <img src={cart_icon} alt="Cart" width="30" />
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {geTotalCartItems()}
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default NavbarMain;
