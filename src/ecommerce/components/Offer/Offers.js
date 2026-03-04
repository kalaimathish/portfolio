
import React from 'react';
import '../Offer/Offers.css'; // Optional for additional styles
import exclucive_image from '../Assets/exclusive_image.png';

export const Offers = () => {
  return (
    <div className="container my-5">
      <div className="row align-items-center">
        {/* Left Section */}
        <div className="col-12 col-md-6 text-center text-md-start mb-4 mb-md-0">
          <h1 className="fw-bold">Exclusive</h1>
          <h1 className="fw-bold">Offers For You</h1>
          <p className="text-muted">ONLY ON BEST SELLERS PRODUCTS</p>
          <button className="btn btn-primary mt-3">Check Now</button>
        </div>

        {/* Right Section */}
        <div className="col-12 col-md-6 text-center">
          <img
            src={exclucive_image}
            alt="Exclusive Offer"
            className="img-fluid"
          />
        </div>
      </div>
    </div>
  );
};


