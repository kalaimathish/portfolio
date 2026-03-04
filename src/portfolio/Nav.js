import React from 'react'
import { Link } from 'react-router-dom'

const NavbarPort = () => {
  return (
    <div>
          {/* Navigation Bar */}
        <nav className=" text-white px-4 py-4 shadow-md flex items-center justify-between">
        <h2 className="text-2xl font-bold ">PORT<span className='text-sky-500'>FOLIO</span></h2>
         <div>
           <ul className="flex gap-6 font-medium text-sm ">
                <li><Link to="/"className=' hover:bg-sky-400 text-White-500  '>Home</Link></li>
                <li><Link to="/about"className=' hover:bg-sky-400 text-White-500 '>About</Link></li>
                <li><Link to="/skills"className=' hover:bg-sky-400 text-White-500 '>Skills</Link></li>
                <li><Link to="/Project"className=' hover:bg-sky-400 text-White-500 '>Project</Link></li>
                <li><Link to="/contact"className=' hover:bg-sky-400 text-White-500 ' >Contact</Link></li>
            </ul>
        </div>
        </nav>
    </div>
  )
}

export default NavbarPort