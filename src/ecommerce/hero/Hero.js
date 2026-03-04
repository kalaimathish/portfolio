// import React from 'react'
// import '../hero/hero.css'
// import hand_icon from '../components/Assets/hand_icon.png'
// import arrow_icon from '../components/Assets/arrow.png'
// import hero_img from '../components/Assets/hero_image.png'
// export const Hero = () => {
//   return (
//     <div className='hero'>
//         <div className='hero-left'>
//             <h2>NEW ARRIVALS ONLY</h2>
//             <div>
//                 <div className='hero-hand-icon'>
//             <p>New</p>
//             <img src={hand_icon} alt=""/>
//         </div>
//         <p>Collections</p>
//         <p>For Everyone</p>
//         </div>
//             <div className='hero-latest-btn'>
//             <div>Latest Collection</div>
//             <img src={arrow_icon} alt=''/>
//             </div>
//             </div>
//                 <div className='hero-right'>
//                  <img src={hero_img} alt=""/>   

//         </div>
//         </div>
//   )
// }
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import hand_icon from '../components/Assets/hand_icon.png';
import arrow_icon from '../components/Assets/arrow.png';
import hero_img from '../components/Assets/hero_image.png';

export const Hero = () => {
  return (
    <div className="container-fluid py-5 bg-light">
      <div className="row align-items-center">
        {/* Left Column */}
        <div className="col-lg-6 text-center text-lg-start mb-4 mb-lg-0">
          <h2 className="mb-3 fw-bold">NEW ARRIVALS ONLY</h2>
          
          <div className="d-flex justify-content-center justify-content-lg-start align-items-center mb-2">
            <p className="mb-0 me-2 fs-5">New</p>
            <img src={hand_icon} alt="Hand Icon" style={{ width: '30px' }} />
          </div>

          <p className="fs-4 mb-1">Collections</p>
          <p className="fs-4 mb-4">For Everyone</p>

          <button className="btn btn-primary d-inline-flex align-items-center">
            Latest Collection
            <img src={arrow_icon} alt="Arrow Icon" className="ms-2" style={{ width: '20px' }} />
          </button>
        </div>

        {/* Right Column */}
        <div className="col-lg-6 text-center">
          <img src={hero_img} alt="Hero" className="img-fluid w-75" />
        </div>
      </div>
    </div>
  );
};
