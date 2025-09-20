import React from 'react'
import Navbar from './Navbar'
import Footer from './home/footer/Footer'

const Contact = () => {
  return (
    <div className='flex flex-col min-h-screen'>
        <Navbar/>
        <main className='flex-1'>
          <h1 className='text-4xl text-center pt-20'>Contact</h1>
        </main>

        <Footer/>
    </div>
  )
}

export default Contact
