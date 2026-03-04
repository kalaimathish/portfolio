import Footer from "./footer";
import Header from "./header";
import "./contact.css";

function Contact(){
    return(
<div>
    <Header/>
    <div className="conc">
    <div className="container">
    <form>
<h2> Contact us </h2>
<input type="text" id="fname" name="firstname" placeholder="Name" required></input><br/>
<input type="email" id="email" name="email" placeholder="Email" required></input><br/>
<input type="tel" id="number" name="number" placeholder="Phone Number" required  pattern="[0-9]{10}"></input><br/>
<textarea id="subject" name="subject" placeholder="Message"></textarea><br/>
<button type="submit" name="">Done</button><br/>
</form>
<div className="address">
    <address>
<h4><span>HATSUN AGRO PRODUCT LTD</span></h4>
<p><span>Plot No. 14,</span></p>
<p><span>Tamil Nadu Housing Board "A" Road,</span></p>
<p><span>Sholinganallur, Chennai - 600 119, India.</span></p>
    </address>
</div></div></div>
<Footer/>
</div>
    );
}
export default Contact;