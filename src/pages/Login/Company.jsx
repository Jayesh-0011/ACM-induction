import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import './Login.css'

export default function Company() {
  const [companyname, setCompanyname] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:4000/api/company-login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ companyname, password }),
    });
    const data = await res.json();
    if (data.token) {
      login(data.token);
      navigate("/company-dashboard");
    } else {
      alert(data.message);
    }
  };

  return (
    <div className="login w-[100vw] h-[100vh] flex justify-center items-center bg-[#0F172A] text-black">
      <form
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur-md rounded-xl shadow-lg p-10 flex flex-col items-center w-96"
      >
        <h1 className="text-3xl font-bold mb-6 text-black">Company Login</h1>

        <input
          type="text"
          value={companyname}
          onChange={(e) => setCompanyname(e.target.value)}
          placeholder="Company Name"
          className="w-full mb-4 p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full mb-6 p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
        />

        <button
          type="submit"
          className="w-full bg-cyan-500 text-white font-semibold py-3 rounded-lg hover:bg-cyan-600 transition"
        >
          Login
        </button>

        <span
          onClick={() => navigate("/company-register")}
          className="mt-4 text-sm text-black cursor-pointer"
        >
          Don’t have an account?{" "}
          <span className="text-yellow-700 hover:underline">Register</span>
        </span>
      </form>
    </div>
  );
}
