import React from "react";
import { Routes, Route } from "react-router-dom";

import NavbarPort from "./Nav";
import Header from "./Header";
import About from "./About";
import Skills from "./Skills";
import Contact from "./Contact";
import Project from "./Project";


const Main = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-slate-900 to-slate-700">
      
      <NavbarPort />

      <Routes>
        <Route path="/" element={<Header />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/project" element={<Project />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

    </div>
  );
};

export default Main;