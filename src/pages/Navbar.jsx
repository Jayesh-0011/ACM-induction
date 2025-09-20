import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div className="bg-white text-black flex justify-between items-center px-8 py-4 shadow-md sticky top-0 w-full z-50 ">
      {/* Logo / Brand */}
      <div
        className="text-xl font-bold hover:cursor-pointer"
        onClick={() => navigate('/')}
      >
        Getintern
      </div>

      {/* Navigation */}
      <nav>
        <ul className="flex gap-8">
          <NavLink
            to="/internships"
            className={({ isActive }) =>
              `hover:bg-gray-200 transition-colors duration-300 p-2 rounded-[15px] px-3 text-[18px] ${
                isActive ? 'font-semibold text-cyan-400 bg-gray-300' : ''
              }`
            }
          >
            <li>Internships</li>
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `hover:bg-gray-200 transition-colors duration-300 p-2 rounded-[15px] px-3 text-[18px] ${
                isActive ? 'font-semibold text-cyan-400 bg-gray-300' : ''
              }`
            }
          >
            <li>About Us</li>
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `hover:bg-gray-200 transition-colors duration-300 p-2 rounded-[15px] px-3 text-[18px] ${
                isActive ? 'font-semibold text-cyan-400 bg-gray-300' : ''
              }`
            }
          >
            <li>Contact Us</li>
          </NavLink>

          {/* ✅ Fixed Logout Button */}
          <button
            className="hover:bg-red-500 transition-colors duration-300 p-2 rounded-[15px] px-3 text-[18px] text-black"
            onClick={logout}
          >
            Logout
          </button>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
