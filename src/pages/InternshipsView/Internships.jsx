import React from 'react'
import Navbar from '../Navbar'
import FallingStars from './FallingStar'
import Footer from '../home/footer/Footer'
import InternNavbar from '../Intern-Dashboard/InternNavbar'

const Internships = () => {
  return (
    <div className='flex flex-col min-h-screen'>
      <InternNavbar />
      <main className='flex-1'>
        <FallingStars />
      </main>

      <Footer />


    </div>
  )
}

export default Internships
