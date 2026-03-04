// import React from 'react';
import '../Breadcrums/Breadcrum.css';
import arrow_icon from '../Assets/breadcrum_arrow.png';

const Breadcrum = ({ product }) => {
  return (
    <div className="container py-2">
      <div className="d-flex flex-wrap align-items-center gap-2 breadcrum text-muted">
        <span>HOME</span>
        <img src={arrow_icon} alt="arrow" className="breadcrum-arrow" />

        <span>SHOP</span>
        <img src={arrow_icon} alt="arrow" className="breadcrum-arrow" />

        <span>{product.category}</span>
        <img src={arrow_icon} alt="arrow" className="breadcrum-arrow" />

        <span>{product.name}</span>
      </div>
    </div>
  );
};

export default Breadcrum;
