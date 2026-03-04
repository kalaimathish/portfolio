import image1 from '../img/qr.png';
import image2 from '../img/qrcode.jpg';

import "../excer/Qrcode.css";
import { useState } from 'react';
function QrCode(){
    const[img,setImg]=useState(image2);
    return(
        <div className="app-container">
            <h1>QR Code  Generator</h1>
            <img src={image1} alt="" className="qr-image"/>
            <div>
            <label htmlFor="data-input" className="label-input"> Data for QrCode </label>
            <input type="text" id="data-input" placeholder='Enter the qr code data'/>
            <label htmlFor="size-input" className="label-input"> Image Size </label>
            <input type="text" id="size-input" placeholder='Enter the image size'/>
            <button className='generatebtn' onClick={()=>alert ("hi")}>Generate QR Code</button>
            <button className='downbtn'>Download QR Code</button>
            </div>
        </div>

    );
};
export default QrCode;