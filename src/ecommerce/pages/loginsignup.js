// import React from 'react'
// import '../pages/css/loginsignup.css'

//  const LoginSignup = () => {
//   return (
//     <div className='loginsignup'>
//       <div className='loginsignup-container'>
//         <h1>Sign Up</h1>
//         <div className='loginsignup-fileds'>
//           <input type='text' placeholder='Enter Name'/>
//           <input type='email' placeholder='Enter Email'/>
//           <input type='password' placeholder='Enter Password'/>
//         </div>
//         <button>Continue</button>
//         <p className='loginsignup-login'>Already have an account ?<span>Login here</span></p>
//         <div className='loginsignup-agree'>
//           <input type='checkbox' name='' id=''/>
//           <p>By continuing, i agree to the terms of use & privacy policy. </p>
//         </div>
      
//       </div>
//     </div>
//   )
// }
// export default LoginSignup;
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const LoginSignup = () => {
  return (
    <div className="container d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="card shadow p-4" style={{ maxWidth: '400px', width: '100%' }}>
        <h2 className="text-center mb-4">Sign Up</h2>

        <form>
          <div className="mb-3">
            <input type="text" className="form-control" placeholder="Enter Name" required />
          </div>
          
          <div className="mb-3">
            <input type="password" className="form-control" placeholder="Enter Password" required />
          </div>

          <button type="submit" className="btn btn-primary w-100 mb-3">Continue</button>

          <p className="text-center">
            Already have an account? <span className="text-primary" role="button">Login here</span>
          </p>

          <div className="form-check d-flex align-items-start">
            <input type="checkbox" className="form-check-input mt-1" id="agreeCheck" required />
            <label className="form-check-label ms-2" htmlFor="agreeCheck">
              By continuing, I agree to the Terms of Use & Privacy Policy.
            </label>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginSignup;

