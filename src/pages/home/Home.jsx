import React from 'react'
import Navbar from '../Navbar'
import Hero from './HERO/Hero'
import Footer from './footer/Footer'
import Container from './Companies/Container'
import Review from './Reviews/Review'
const Home = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Container/>
      <Review/>
      <Footer/>

       
    </div>
  )
}

export default Home

