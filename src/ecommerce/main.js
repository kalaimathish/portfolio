
import NavbarMain from "./navbar/navbar";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import { Shop } from "./pages/shop";
import  ShopCategory  from "./pages/ShopCategory";
import  Product  from "./pages/product";
import { Cart } from "./pages/cart";
import  LoginSignup  from "./pages/loginsignup";
import { Footer } from "./components/Footer/Footer";
import men_banner from './components/Assets/banner_mens.png'
import women_banner from './components/Assets/banner_women.png'
import kids_banner from './components/Assets/banner_kids.png'
function Mainsite(){
    return(
        <> 
        <BrowserRouter>
        <NavbarMain/>
        <Routes>
            <Route path="/" element={<Shop/>}/>
            <Route path="/mens" element={<ShopCategory banner={men_banner} category="men"/>}/>
            <Route path="/womens" element={<ShopCategory banner={women_banner} category="women" />}/>
            <Route path="/kids" element={<ShopCategory banner={kids_banner} category="kid" />}/>
            <Route path="/product" element={<Product/>}>
            <Route path=":productId" element={<Product/>}/></Route>
            <Route path="/cart" element={<Cart/>}/>
            <Route path="/login" element={<LoginSignup/>}/>
        </Routes>
        <Footer/>
        </BrowserRouter>
        </>
    );
};
export default Mainsite;