import React, { useContext, useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { useCompany } from '../../hooks/CompanyContext';


const CompDashNavbar = () => {
  const [data, setData] = useState({});
  const { logout, token } = useContext(AuthContext);
  const {company, setCompany}= useCompany()
  
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/company-login');
      return;
    }

    const getData = async () => {
      try {
        const res = await fetch("http://localhost:4000/company-dashboard", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
        });

        // Redirect to login if token invalid
        if (!res.ok) {
          navigate('/company-login');
          return;
        }

        const json = await res.json();
        setData(json.user); // json.user contains name, role, id
        setCompany(json.user.name)
      } catch (err) {
        console.error(err);
        navigate('/company-login');
      }
    };

    getData();
  }, []);

  return (
    <div className="bg-white text-black flex justify-between items-center px-8 py-4 shadow-md sticky top-0 z-20">
      
      <div
        className="text-xl font-bold hover:cursor-pointer"
        onClick={() => navigate('/company-dashboard')}
      >
        {data.name}
      </div>

      <nav>
        <ul className="flex gap-8">
          <NavLink
            to="/company-dashboard/profile"
            className={({ isActive }) =>
              `hover:bg-gray-200 transition-colors duration-300 p-2 rounded-[15px] px-3 text-[18px] ${
                isActive ? 'font-semibold text-cyan-400 bg-gray-300' : ''
              }`
            }
          >
            <li>Add Internship</li>
          </NavLink>
          <NavLink
            to="/internship-applicants"
            className={({ isActive }) =>
              `hover:bg-gray-200 transition-colors duration-300 p-2 rounded-[15px] px-3 text-[18px] ${
                isActive ? 'font-semibold text-cyan-400 bg-gray-300' : ''
              }`
            }
          >
            <li>Applicants</li>
          </NavLink>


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

export default CompDashNavbar;
