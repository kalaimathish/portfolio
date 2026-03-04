import Footer from './footer';
import Header from './header';
import image1 from './img/ice5.jpg';
import image2 from './img/ice2.jpg';
import image3 from './img/icec3.jpg';
import Image4 from './img/icec4.jpg';
import image5 from './img/icec5.jpg';
import image6 from './img/icec1.jpg';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
function Multicarousel(){
  
    const responsive = {
        superLargeDesktop: {

          breakpoint: { max: 4000, min: 3000 },
          items: 5
        },
        desktop: {
          breakpoint: { max: 3000, min: 1024 },
          items: 3
        },
        tablet: {
          breakpoint: { max: 1024, min: 464 },
          items: 2
        },
        mobile: {
          breakpoint: { max: 464, min: 0 },
          items: 1
        }
      };
    return(
      <>
      <Header/>
<Carousel
  swipeable={false}
  draggable={false}
  showDots={true}
  responsive={responsive}
  ssr={true} // means to render carousel on server-side.
  infinite={true}
  autoPlay={ true}
  autoPlaySpeed={1000}> 
  <img src={image1} alt='imgi' className='d-block w-100'/>
        <img src={image2} alt='imgi' className='d-block w-100'/>
        <img src={image3} alt='imgi' className='d-block w-100'/>
        <img src={Image4} alt='imgi' className='d-block w-100'/>
        <img src={image5} alt='imgi' className='d-block w-100'/>
        <img src={image6} alt='imgi' className='d-block w-100'/>
  </Carousel><Footer/>
  </>
    );
}

export default Multicarousel;