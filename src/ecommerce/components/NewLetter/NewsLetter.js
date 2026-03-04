// import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export const NewsLetter = () => {
  return (
    <div className="container py-5 text-center bg-light rounded">
      <h1 className="mb-3">Get Exclusive Offers On Your Email</h1>
      <p className="mb-4">Subscribe to our newsletter and stay updated</p>
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="input-group">
            <input
              type="email"
              className="form-control"
              placeholder="Enter your Email"
              aria-label="Email"
            />
            <button className="btn btn-primary" type="button">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
