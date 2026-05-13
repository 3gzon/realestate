import React from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
    const activeLink = ({ isActive }) =>
        `text-sm font-medium transition-colors ${isActive}         
    ? 'text-blue-600' : 'text-gray-600 hover: text-gray-900'`

    const user = null;
    return (
        <header>
            <nav className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                    <Link to="/" className="text-xl font-bold">
                        <span className="text-blue">real estate</span>
                    </Link>
                    <ul className="flex items-center list-none m-0 p-0 gap-6">
                        <li>
                            <NavLink to="/" className={activeLink}>Home</NavLink>
                        </li>
                        <li>
                            <NavLink to="/properties" className={activeLink}>Properties</NavLink>
                        </li>
                        {!user && (
                            <>
                                <li>
                                    <NavLink to="/login" className={activeLink}>Login</NavLink>
                                </li>
                                <li>
                                    <NavLink to="/register" className={activeLink}>Register</NavLink>
                                </li>
                            </>

                        )}

                        {user && (
                            <>
                                <li>
                                    <NavLink to="/dashboard" className={activeLink}>Dashboard</NavLink>
                                </li>
                                <li>
                                    <NavLink to="/my-properties" className={activeLink}>My properties</NavLink>
                                </li>
                                <li>
                                    <NavLink to="/add-property" className={activeLink}>Add property</NavLink>
                                </li>
                                <li>
                                    Hi, {user.fullName}
                                </li>
                                <li>
                                   <button>log out</button>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </nav>
        </header>
    )
}

export default Navbar;
