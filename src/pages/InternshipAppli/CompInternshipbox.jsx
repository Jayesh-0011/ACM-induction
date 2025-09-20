import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';

const CompInternshipbox = ({ role, stipend, duration, requirements, company, id }) => {
  const [data, setData] = useState([]);
  const { token } = useContext(AuthContext);

  const getData = async () => {
    try {
      const res = await fetch("http://localhost:4000/internship-applicants", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ id })
      });
      const json = await res.json();
      // Adding a local status field to track accepted/rejected
      const applicantsWithStatus = json.map(app => ({ ...app, status: app.status || null }));
      setData(applicantsWithStatus);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const handleAccept = async (applicantId) => {
    // API call to accept applicant
    console.log(`Accepted applicant: ${applicantId}`);
    alert(`Accepted applicant: ${applicantId}`);
    setData(prev => prev.map(app => app._id === applicantId ? { ...app, status: 'accepted' } : app));
  };

  const handleReject = async (applicantId) => {
    // API call to reject applicant
    console.log(`Rejected applicant: ${applicantId}`);
    alert(`Rejected applicant: ${applicantId}`);
    setData(prev => prev.map(app => app._id === applicantId ? { ...app, status: 'rejected' } : app));
  };

  return (
    <div className="bg-gray-800 text-white rounded-3xl shadow-2xl p-6 w-full max-w-md mx-auto hover:scale-105 transform transition-all duration-300 border border-gray-700">
      {/* Company Name */}
      <h2 className="text-2xl text-center font-extrabold mb-4 text-cyan-400 tracking-wide">{company}</h2>

      {/* Internship Details */}
      <div className="grid grid-cols-3 gap-4 text-gray-300 mb-4 text-sm md:text-base text-center">
        <div className="bg-gray-700 p-2 rounded-lg">
          <p className="font-semibold">Role</p>
          <p>{role}</p>
        </div>
        <div className="bg-gray-700 p-2 rounded-lg">
          <p className="font-semibold">Stipend</p>
          <p>₹{stipend}</p>
        </div>
        <div className="bg-gray-700 p-2 rounded-lg">
          <p className="font-semibold">Duration</p>
          <p>{duration} months</p>
        </div>
      </div>

      {/* Requirements */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2 text-gray-200 text-lg">Requirements</h3>
        <p className="text-gray-300 text-sm leading-relaxed">{requirements}</p>
      </div>

      {/* Applicants */}
      <div>
        <h3 className="text-lg font-semibold mb-3 text-gray-200">Applicants</h3>
        {data.length === 0 ? (
          <p className="text-gray-400 italic">No applicants yet</p>
        ) : (
          <div className="space-y-3 max-h-64 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800">
            {data.map(applicant => (
              <div key={applicant._id} className="bg-gray-700 p-3 rounded-xl border border-gray-600 flex flex-col md:flex-row justify-between items-start md:items-center hover:bg-gray-600 transition-colors">
                <div className="mb-2 md:mb-0">
                  <span className="font-medium text-sm md:text-base">{applicant.intern_username}</span>
                  <div>
                    <a 
                      href={applicant.cv} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-cyan-400 hover:text-cyan-500 underline text-sm md:text-base"
                    >
                      View Resume
                    </a>
                  </div>
                </div>
                <div className="flex gap-2 mt-2 md:mt-0">
                  {/* Accept button disabled if already accepted */}
                  <button
                    onClick={() => handleAccept(applicant._id)}
                    disabled={applicant.status === 'accepted'}
                    className={`px-3 py-1 rounded-lg font-semibold text-sm md:text-base transition-colors ${
                      applicant.status === 'accepted' ? 'bg-gray-500 text-gray-300 cursor-not-allowed' : 'bg-green-500 hover:bg-green-600 text-black'
                    }`}
                  >
                    {applicant.status === 'accepted' ? 'Accepted' : 'Accept'}
                  </button>
                  
                  {/* Show Reject only if not accepted */}
                  {applicant.status !== 'accepted' && (
                    <button
                      onClick={() => handleReject(applicant._id)}
                      className="bg-red-500 hover:bg-red-600 text-black px-3 py-1 rounded-lg font-semibold text-sm md:text-base transition-colors"
                    >
                      Reject
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CompInternshipbox;
