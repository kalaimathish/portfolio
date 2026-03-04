
import React from 'react';
import '../Footer/Footer.css'; // You can keep styles here if needed
import footer_logo from '../Assets/logo_big.png';
import insta_icon from '../Assets/instagram_icon.png';
import pintester_icon from '../Assets/pintester_icon.png';
import whatsapp_icon from '../Assets/whatsapp_icon.png';
import { Link } from 'react-router-dom';


export const Footer = () => {
  return (
    <footer className="bg-light pt-5 pb-3">
      <div className="container text-center text-md-start">
        <div className="row align-items-center mb-4">
          {/* Logo and Brand */}
          <div className="col-md-4 mb-3 mb-md-0 d-flex flex-column align-items-center align-items-md-start">
            <img src={footer_logo} alt="Shopper Logo" className="mb-2" style={{ width: '100px' }} />
            <h5 className="m-0">SHOPPER</h5>
          </div>

          {/* Links */}
          <div className="col-md-4 mb-3 mb-md-0">
  <ul className="list-unstyled d-flex flex-wrap justify-content-center gap-3 m-0 p-0">
    <li><Link to="/company" className="text-dark text-decoration-none">Company</Link></li>
    <li><Link to="/products" className="text-dark text-decoration-none">Products</Link></li>
    <li><Link to="/offices" className="text-dark text-decoration-none">Offices</Link></li>
    <li><Link to="/about" className="text-dark text-decoration-none">About</Link></li>
    <li><Link to="/contact" className="text-dark text-decoration-none">Contact</Link></li>
  </ul>
</div>


          {/* Social Icons */}
          <div className="col-md-4 d-flex justify-content-center justify-content-md-end">
            <div className="d-flex gap-3">
              <img src={insta_icon} alt="Instagram" style={{ width: '30px' }} />
              <img src={pintester_icon} alt="Pinterest" style={{ width: '30px' }} />
              <img src={whatsapp_icon} alt="WhatsApp" style={{ width: '30px' }} />
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center">
          <hr />
          <p className="mb-0">&copy; 2025 All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
};


