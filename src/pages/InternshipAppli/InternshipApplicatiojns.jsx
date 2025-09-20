import React, { useState } from 'react'
import CompDashNavbar from '../Company-Dashboard/CompDashNavbar'
import { NavLink, useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'
import { useCompany } from '../../hooks/CompanyContext'
import Design from './Design'
import Footer from '../home/footer/Footer'
const InternshipApplicatiojns = () => {
  return (
    <div className='flex flex-col'>
      <CompDashNavbar />
      <main className='flex-1'>
        <Design />
      </main>
      <Footer/>

    </div>
  )
}

export default InternshipApplicatiojns

