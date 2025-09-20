import React, { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { AuthContext } from '../../context/AuthContext';
import { useCompany } from '../../hooks/CompanyContext';
import { Navigate, useNavigate } from 'react-router-dom';

const CompDashProfile = () => {
  const Navigate = useNavigate()
  const { token } = useContext(AuthContext);
  const { company } = useCompany();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await fetch("http://localhost:4000/Submit-internship", {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        }
      });
      const res = await response.json();
      if (res)  Navigate('/company-dashboard')
    } catch (err) {
      console.error(err);
      alert('Failed to post internship.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-gray-800 shadow-lg rounded-xl p-8 border border-gray-700">
        <h1 className="text-3xl font-bold text-center text-white mb-8">{company}</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Company Description */}
          <div>
            <label className="block text-gray-300 font-medium mb-1">Company Description</label>
            <textarea
              {...register('compdesc', { required: "This field is required" })}
              placeholder="Enter description of your company"
              className="w-full p-3 rounded-lg border border-gray-600 bg-gray-700 focus:ring-2 focus:ring-cyan-400 focus:outline-none resize-none text-white"
              rows={3}
            />
            {errors.compdesc && <p className="text-red-500 mt-1">{errors.compdesc.message}</p>}
          </div>

          {/* Role and Stipend */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-300 font-medium mb-1">Role of the Intern</label>
              <input
                type="text"
                {...register('role', { required: "This field is required" })}
                placeholder="Role"
                className="w-full p-3 rounded-lg border border-gray-600 bg-gray-700 focus:ring-2 focus:ring-cyan-400 focus:outline-none text-white"
              />
              {errors.role && <p className="text-red-500 mt-1">{errors.role.message}</p>}
            </div>

            <div>
              <label className="block text-gray-300 font-medium mb-1">Stipend (₹)</label>
              <input
                type="number"
                {...register('stipend', { required: "This field is required" })}
                placeholder="Enter amount in rupees"
                className="w-full p-3 rounded-lg border border-gray-600 bg-gray-700 focus:ring-2 focus:ring-cyan-400 focus:outline-none text-white"
              />
              {errors.stipend && <p className="text-red-500 mt-1">{errors.stipend.message}</p>}
            </div>
          </div>

          {/* Duration */}
          <div>
            <label className="block text-gray-300 font-medium mb-1">Duration (in months)</label>
            <input
              type="text"
              {...register('duration', { required: "This field is required" })}
              placeholder="Duration"
              className="w-full p-3 rounded-lg border border-gray-600 bg-gray-700 focus:ring-2 focus:ring-cyan-400 focus:outline-none text-white"
            />
            {errors.duration && <p className="text-red-500 mt-1">{errors.duration.message}</p>}
          </div>

          {/* Role Description */}
          <div>
            <label className="block text-gray-300 font-medium mb-1">Role Description</label>
            <textarea
              {...register('roledesc', { required: "This field is required" })}
              placeholder="A brief description of the role of the intern"
              className="w-full p-3 rounded-lg border border-gray-600 bg-gray-700 focus:ring-2 focus:ring-cyan-400 focus:outline-none resize-none text-white"
              rows={3}
            />
            {errors.roledesc && <p className="text-red-500 mt-1">{errors.roledesc.message}</p>}
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full md:w-1/2 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50"
            >
              {isSubmitting ? "Posting..." : "Post Internship"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CompDashProfile;
