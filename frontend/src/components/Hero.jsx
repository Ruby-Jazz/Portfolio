import React from 'react'
import { Link } from 'react-scroll'
const Hero = () => {
  return (
    
      <section className="hero">
    <div className="hero-text">
      <h2>Hi, I'm <span>Reuben Precious</span></h2>
      <p>Full-Stack Developer | React | Node.js</p>
   <Link to='projects' smooth={true} offset={-60} duration={500} className='btn'>View My Works</Link>
    </div>
    <img src='images/profile.jpg' alt="Profile" className="hero-img" />
  </section>
  )
}

export default Hero