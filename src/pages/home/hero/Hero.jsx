import React from 'react'
import './Hero.css'
import { useNavigate } from 'react-router-dom'
import Ballpit from "./Ballpit";
import ImportGradiantText from './ImportGradiantText';
import ImportShinyText from './ImportShinyText';
import { AuthContext } from '../../../context/AuthContext';
import { useContext } from 'react';

const Hero = () => {
  const navigate = useNavigate()
  const {token}=useContext(AuthContext)

  return (
    <div
      className="h-[89vh] bg-[#0F172A] relative overflow-hidden"
      style={{ minHeight: '500px', maxHeight: '100vh', width: '100%' }}
    >
      {/* Background Animation */}
      <Ballpit
        count={25}
        gravity={0.5}
        friction={0.9975}
        wallBounce={0.95}
        followCursor={true}
        colors={[400, 200, 250]}
        ambientColor={16777215}
        ambientIntensity={1}
        lightIntensity={200}
        minSize={0.5}
        maxSize={1}
        size0={1}
        maxVelocity={0.15}
        maX={5}
        maxZ={2}
      />

      {/* Foreground Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 z-10">
        <ImportGradiantText />
        <ImportShinyText />
        <div className="flex gap-6">
          <button
            className="button-green px-6 py-2 rounded-lg text-[4em]"
            onClick={() => token ? (navigate('/company-dashboard')): navigate('/company-login')}
          >
            Post Internships
          </button>
          <button
            className="button-green px-6 py-2 rounded-lg"
            onClick={() => token ? (navigate('/intern-dashboard')): navigate('/intern-login')}
          >
            Intern Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
