import Image4 from './img/ice4.jpg';
import image1 from './img/ice1.jpg';
import image2 from './img/ice2.jpg';
import image3 from './img/ice3.jpg';
import { Link } from 'react-router-dom';

function Home(){
    return(
       
<div>
      <nav className='navbar navbar-expand-lg navbar-dark bg-dark'>
      <div className='container-fluid'>
        <div className='collapse navbar-collapse' id="mynavbar">
          <ul className='navbar-nav me-auto'>
            <li className='nav-item'>
              <Link className='nav-link' to='/'>Home</Link>
            </li>
            <li className='nav-item'>
              <Link className='nav-link' to='/about'>About</Link>
            </li>
            <li className='nav-item'>
              <Link className='nav-link' to='/contact'>Contact</Link>
            </li>
            <li className='nav-item'>
              <Link className='nav-link' to='/multicar'>Multicarousel</Link>
            </li>
          </ul>
        </div>
      </div></nav>
    <div id='carouselExampleSlidesOnly' className="carousel slide" data-bs-ride="carousel">
      <div className='carousel-indicators'>
        <button type='button' data-bs-target="#carouselExampleSlidesOnly" data-bs-slide-to="0" className='active' aria-current="true"></button>
        <button type='button' data-bs-target="#carouselExampleSlidesOnly" data-bs-slide-to="1"></button>
        <button type='button' data-bs-target="#carouselExampleSlidesOnly" data-bs-slide-to="2"></button>
      </div>
      
      <div className='carousel-inner'>
        <div className='carousel-item active'>
          <img src={Image4} alt='Ice Cream' className='d-block w-100' />
        </div>
        <div className='carousel-item'>
          <img src={image1} alt='Ice Cream' className='d-block w-100' />
        </div>
        <div className='carousel-item'>
          <img src={image2} alt='Ice Cream' className='d-block w-100' />
        </div>
      </div>

      <button className='carousel-control-prev' type='button' data-bs-target='#carouselExampleSlidesOnly' data-bs-slide='prev'>
        <span className='carousel-control-prev-icon' aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      
      <button className='carousel-control-next' type='button' data-bs-target='#carouselExampleSlidesOnly' data-bs-slide='next'>
        <span className='carousel-control-next-icon' aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
      </div>
      
      <div className='container-fluid mt-2'>
        <div className="row">
          <div className="col-6 order-2 text-center">
            <h2>Ice cream-Candy Dream</h2>
            <p>a rich, sweet, creamy frozen food made from variously flavored cream and milk products churned or stirred to a smooth consistency during the freezing process and often containing gelatin, eggs, fruits, nuts, etc.</p>
          </div>
          <div className="col-6 order-1">
            <img src={image3} alt='Ice Cream' className='d-block w-100 rounded' />
          </div>
        </div>
      </div>
    <Footer/>
    </div>
    );
}
export default Home;