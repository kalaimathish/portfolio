import React from "react";

const Project = () => {
  return (
    <div className="text-white py-20 px-6">
      <h2 className="text-3xl font-bold text-center mb-10">My Projects</h2>

      <div className="grid md:grid-cols-3 gap-8">

        {/* Project Card */}
        <div className="bg-slate-800 p-6 rounded-lg shadow-lg hover:scale-105 transition duration-300">
          <h3 className="text-xl font-semibold mb-3">
            Lab Management System
          </h3>

          <p className="text-gray-300 mb-4">
            React + Tailwind based lab inventory system with filter and add system feature.
          </p>

          <div className="flex gap-4">
            <a
              href="https://github.com/kalaimathish"
              target="_blank"
              rel="noreferrer"
              className="text-sky-400"
            >
              GitHub →
            </a>

            <a
              href="#"
              className="text-sky-400"
            >
              Live Demo →
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Project;