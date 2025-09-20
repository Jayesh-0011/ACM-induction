import React from 'react';
import CompDashNavbar from './CompDashNavbar';

const CompDash = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-white">
      {/* Navbar */}
      <CompDashNavbar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col justify-center p-6 md:p-10 space-y-8">
        {/* Welcome Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-cyan-400 mb-2">
            Welcome Back, Spotmate!
          </h1>
          <p className="text-gray-300 text-lg md:text-xl">
            Manage your internships and track applicants easily.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 text-center">
            <h2 className="text-xl font-semibold mb-2">Total Internships</h2>
            <p className="text-3xl font-bold text-cyan-400">12</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 text-center">
            <h2 className="text-xl font-semibold mb-2">Pending Applicants</h2>
            <p className="text-3xl font-bold text-yellow-400">8</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 text-center">
            <h2 className="text-xl font-semibold mb-2">Accepted Applicants</h2>
            <p className="text-3xl font-bold text-green-400">4</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CompDash;
