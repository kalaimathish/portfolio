
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const DescriptionBox = () => {
  return (
    <div className="container my-5">
      {/* Navigator Tabs */}
      <div className="d-flex border-bottom mb-4">
        <div className="me-4 pb-2 border-bottom border-primary fw-bold">
          Description
        </div>
        <div className="text-muted pb-2">Reviews (122)</div>
      </div>

      {/* Description Content */}
      <div className="mb-3">
        <p>
          ShopEase is an e-commerce website that offers a wide range of products, including
          electronics, fashion, home goods, and more. Our mission is to provide an easy and
          convenient shopping experience for our customers, with a focus on quality,
          affordability, and excellent customer service.
        </p>
        <p>
          An e-commerce dress website is an online platform that specializes in selling various
          types of dresses, catering to diverse customer preferences. These websites offer a wide
          range of dress styles, from casual wear to formal evening gowns, and often feature
          filters for size, color, price, and occasion.
        </p>
      </div>
    </div>
  );
};

export default DescriptionBox;
