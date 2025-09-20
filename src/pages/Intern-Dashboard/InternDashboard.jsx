import React, { useContext, useEffect, useState } from 'react';
import InternNavbar from './InternNavbar';
import Footer from '../home/footer/Footer';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const InternDashboard = () => {
  const navigate = useNavigate();
  const { token } = useContext(AuthContext);
  const [data, setData] = useState({});

  const getData = async () => {
    try {
      const res = await fetch("http://localhost:4000/intern-dashboard", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        navigate('/intern-login');
        return;
      }

      const json = await res.json();
      setData(json.user);

    } catch (err) {
      console.error(err);
      navigate('/intern-login');
    }
  };

  useEffect(() => {
    if (!token) {
      navigate('/intern-login');
      return;
    }
    getData();
  }, [token]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-white">
      {/* Navbar */}
      <InternNavbar data={data} />

      {/* Main Content */}
      <main className="flex-1 flex flex-col justify-center p-6 md:p-10 space-y-12">
        {/* Welcome Section */}
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-cyan-400 mb-2">
            Welcome, {data.username || 'Intern'}!
          </h1>
          <p className="text-gray-300 text-lg md:text-xl">
            Explore internships and manage your applications easily.
          </p>
          <button
            onClick={() => navigate('/upload-resume')}
            className="mt-4 bg-green-500 hover:bg-green-600 text-black font-semibold py-2 px-6 rounded-lg transition-colors"
          >
            Upload Resume
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700">
            <h2 className="text-xl font-semibold mb-2">Applied Internships</h2>
            <p className="text-3xl font-bold text-yellow-400">{data.applied || 0}</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700">
            <h2 className="text-xl font-semibold mb-2">Accepted Offers</h2>
            <p className="text-3xl font-bold text-green-400">{data.accepted || 0}</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700">
            <h2 className="text-xl font-semibold mb-2">Pending Applications</h2>
            <p className="text-3xl font-bold text-cyan-400">{data.pending || 0}</p>
          </div>
        </div>

        {/* Recent Applications Section */}
        <div>
          <h2 className="text-2xl font-bold text-cyan-400 mb-6 text-center">
            Recent Applications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.recentApplications?.length > 0 ? (
              data.recentApplications.map((internship, index) => (
                <div
                  key={index}
                  className="bg-gray-800 p-4 rounded-xl shadow-lg border border-gray-700 hover:scale-105 transform transition-all duration-300"
                >
                  <h3 className="text-lg font-semibold text-cyan-400 mb-2">{internship.company}</h3>
                  <p><strong>Role:</strong> {internship.role}</p>
                  <p><strong>Stipend:</strong> ₹{internship.stipend}</p>
                  <p><strong>Duration:</strong> {internship.duration} months</p>
                  <p><strong>Status:</strong> 
                    <span className={`ml-1 font-semibold ${
                      internship.status === 'Accepted' ? 'text-green-400' :
                      internship.status === 'Rejected' ? 'text-red-500' :
                      'text-yellow-400'
                    }`}>
                      {internship.status}
                    </span>
                  </p>
                </div>
              ))
            ) : (
              <p className="text-gray-400 col-span-full text-center">No recent applications yet</p>
            )}
          </div>
        </div>
      </main>


 
    </div>
  );
};

export default InternDashboard;
