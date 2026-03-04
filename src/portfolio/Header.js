import React from "react";
import profile from "../assets/my.jpeg"; // add your image

const Header = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-slate-900 to-slate-700 flex items-center justify-center px-6">
      
      <div className="grid md:grid-cols-2 gap-10 items-center">

        {/* Left Content */}
        <div className="text-white">
          <h3 className="text-lg">Hello, I'm</h3>

          <h1 className="text-5xl font-bold mb-4">
            KALAI MATHI
          </h1>

          <h3 className="text-xl mb-4">
            And I'm a{" "}
            <span className="text-sky-400 font-semibold">
              Frontend Developer
            </span>
          </h3>

          <p className="text-gray-300 mb-6 max-w-md">
            Passionate frontend developer skilled in React, Tailwind CSS and modern UI design. 
            I build responsive and user-friendly web applications.
          </p>

          <div className="flex gap-4">
            <a href="/Kalaimathi_CV.pdf" download>
              <button className="px-6 py-3 bg-sky-500 rounded-md hover:bg-sky-600 transition">
                Download CV
              </button>
            </a>

            <a href="https://github.com/kalaimathish/Toy-shop.git" target="_blank">
              <button className="px-6 py-3 border border-sky-400 rounded-md hover:bg-sky-500 hover:text-white transition">
                View GitHub
              </button>
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img 
            src={profile} 
            alt="profile" 
            className="w-72 rounded-full shadow-lg border-4 border-sky-400"
          />
        </div>

      </div>

    </div>
  );
};

export default Header;