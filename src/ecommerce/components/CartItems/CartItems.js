


// export default CartItems
import React, { useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import remove_icon from '../Assets/cart_cross_icon.png';
import 'bootstrap/dist/css/bootstrap.min.css';
import './CartItems.css'; // Keep minimal styles for icons and spacing

const CartItems = () => {
  const { geTotalCartAmount, all_product, cartItems, removeFromCart } = useContext(ShopContext);

  return (
    <div className="container my-5">
      {/* Header Row (Hidden on small screens) */}
      <div className="row fw-bold text-secondary py-3 border-bottom d-none d-md-flex">
        <div className="col-md-2">Product</div>
        <div className="col-md-3">Title</div>
        <div className="col-md-2 text-center">Price</div>
        <div className="col-md-2 text-center">Quantity</div>
        <div className="col-md-2 text-center">Total</div>
        <div className="col-md-1 text-center">Remove</div>
      </div>

      {/* Cart Items */}
      {all_product.map((e) => {
        if (cartItems[e.id] > 0) {
          return (
            <div key={e.id} className="row align-items-center py-3 border-bottom">
              <div className="col-12 col-md-2 mb-2 mb-md-0 text-center">
                <img src={e.image} alt={e.name} className="img-fluid carticon-product-icon" />
              </div>
              <div className="col-12 col-md-3 mb-2 mb-md-0">
                <p className="mb-0">{e.name}</p>
              </div>
              <div className="col-6 col-md-2 text-md-center mb-2 mb-md-0">
                ${e.new_price}
              </div>
              <div className="col-6 col-md-2 text-md-center mb-2 mb-md-0">
                <button className="btn btn-outline-secondary">{cartItems[e.id]}</button>
              </div>
              <div className="col-6 col-md-2 text-md-center mb-2 mb-md-0">
                ${(e.new_price * cartItems[e.id]).toFixed(2)}
              </div>
              <div className="col-6 col-md-1 text-center">
                <img
                  src={remove_icon}
                  alt="Remove"
                  className="carticon-remove-icon"
                  onClick={() => removeFromCart(e.id)}
                />
              </div>
            </div>
          );
        }
        return null;
      })}

      {/* Cart Summary & Promo Section */}
      <div className="row mt-5">
        {/* Cart Totals */}
        <div className="col-12 col-lg-6 mb-4">
          <h3>Cart Totals</h3>
          <div className="d-flex justify-content-between py-2 border-bottom">
            <span>Subtotal</span>
            <span>${geTotalCartAmount()}</span>
          </div>
          <div className="d-flex justify-content-between py-2 border-bottom">
            <span>Shipping Fee</span>
            <span>Free</span>
          </div>
          <div className="d-flex justify-content-between py-2 border-bottom fw-bold">
            <span>Total</span>
            <span>${geTotalCartAmount()}</span>
          </div>
          <button className="btn btn-danger w-100 mt-3">Proceed To Checkout</button>
        </div>

        {/* Promo Code */}
        <div className="col-12 col-lg-6">
          <p>If you have a promo code, enter it here:</p>
          <div className="input-group cartitems-promobox">
            <input type="text" className="form-control" placeholder="Promo code" />
            <button className="btn btn-dark">Submit</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItems;
