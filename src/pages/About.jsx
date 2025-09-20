import React from 'react'
import Navbar from './Navbar'
import Footer from './home/footer/Footer'

const About = () => {
  return (
    <div className='flex flex-col min-h-screen'>
        <Navbar/>
        <main className='flex-1'>
            <h1 className='p-20 text-center text-4xl '>About Us</h1>
        </main>
        <Footer/>

    </div>
  )
}

export default About
