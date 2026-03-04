import React, { useContext } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import star_icon from '../Assets/star_icon.png';
import star_dull_icon from '../Assets/star_dull_icon.png';
import { ShopContext } from '../../context/ShopContext';

const ProductDisplay = (props) => {
  const { product } = props;
  const { addToCart } = useContext(ShopContext);

  return (
    <div className="container my-5">
      <div className="row">
        {/* Left side - Images */}
        <div className="col-lg-6 mb-4">
          <div className="row mb-3">
            {[1, 2, 3, 4].map((_, i) => (
              <div className="col-3" key={i}>
                <img src={product.image} alt="" className="img-fluid border rounded" />
              </div>
            ))}
          </div>
          <div>
            <img src={product.image} alt="" className="img-fluid rounded w-100" />
          </div>
        </div>

        {/* Right side - Product Info */}
        <div className="col-lg-6">
          <h2>{product.name}</h2>

          {/* Star Ratings */}
          <div className="d-flex align-items-center mb-3">
            {[...Array(4)].map((_, i) => (
              <img src={star_icon} alt="star" key={i} style={{ width: '20px', marginRight: '5px' }} />
            ))}
            <img src={star_dull_icon} alt="dull star" style={{ width: '20px', marginRight: '5px' }} />
            <p className="mb-0 ms-2">(122)</p>
          </div>

          {/* Prices */}
          <div className="d-flex align-items-center mb-3">
            <span className="text-muted text-decoration-line-through me-3">${product.old_price}</span>
            <span className="fs-5 fw-bold text-danger">${product.new_price}</span>
          </div>

          {/* Description */}
          <p className="mb-4">
            A lightweight, usually knitted, pullover shirt with a round neckline and short sleeves,
            worn as an undershirt or garment.
          </p>

          {/* Size Selection */}
          <div className="mb-4">
            <h5>Select Size</h5>
            <div className="d-flex flex-wrap gap-2">
              {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                <div key={size} className="border px-3 py-2 rounded cursor-pointer">
                  {size}
                </div>
              ))}
            </div>
          </div>

          {/* Add to Cart Button */}
          <button className="btn btn-primary mb-3" onClick={() => addToCart(product.id)}>
            Add to Cart
          </button>

          {/* Category & Tags */}
          <p><strong>Category:</strong> Women T-Shirt, Crop top</p>
          <p><strong>Tags:</strong> Modern latest collection</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDisplay;
