import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
    const activeLink = ({ isActive }) => 
        `text-sm font-medium transition-colors ${isActive}         
    ? 'text-blue-600' : 'text-gray-600 hover: text-gray-900'`
        
    
    return (
        <header>
            <nav className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                    <Link to="/" className="text-xl font-bold">
                        <span className="text-blue">real estate</span>
                    </Link>
                    <ul className="flex items-center"> 
                        
                    </ul>
                </div>
            </nav>
      </header>
  )
}

export default Navbar;
