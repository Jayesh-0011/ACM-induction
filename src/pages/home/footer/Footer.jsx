import React from 'react'
import { NavLink } from 'react-router-dom'

const Footer = () => {
  return (
    <div className=' bg-[#000000] text-white items-center text-center '>
        <h1 className='text-center text-3xl  p-3'>Get In Touch</h1>
        <div>
            <ul className='flex justify-center gap-20 my-3 p-3 '>
                <NavLink className={'hover:text-yellow-500 hover:underline'} to='/'><li>Home</li></NavLink>
                <NavLink className={'hover:text-yellow-500 hover:underline'} to='/about'><li>About Us</li></NavLink>
                <NavLink className={'hover:text-yellow-500 hover:underline'} to='/contact'><li>Contact Us</li></NavLink>
                <NavLink className={'hover:text-yellow-500 hover:underline'} to='/internships'><li>Internships</li></NavLink>
            </ul>
        </div>
        <div className='bg-[#222222]'>
            &copy; Internship Portals
        </div>
    </div>
  )
}

export default Footer
