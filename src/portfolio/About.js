import React from "react";
import Image from "../portfolio/img/ab.png";

const About = () => {
  return (
    <div className="min-h-screen text-white px-6 py-16">
      
      <h3 className="text-3xl font-bold text-sky-500 mb-10 text-center">
        About Me
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-5xl mx-auto">
        
        <div>
          <img
            src={Image}
            alt="about"
            className="rounded-xl shadow-lg"
          />
        </div>

        <div className="text-lg space-y-4">
          <p>
            Hello! I’m a passionate Frontend Developer with a Master’s
            in Computer Science (2017).
          </p>

          <p>
            Recently completed modern frontend development course
            focused on React, JavaScript and responsive design.
          </p>

          <p>
            <strong>Skills:</strong> HTML, CSS, JavaScript, React,
            Bootstrap, Tailwind CSS, SQL, TypeScript, Git
          </p>
        </div>

      </div>
    </div>
  );
};

export default About;