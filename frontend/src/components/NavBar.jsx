import React from 'react'
import {Link} from 'react-scroll'
const NavBar = ({navRef,mobileMenu,setMobileMenu}) => {
  return (

   <nav ref={navRef}>
  <h1 className="logo">Ruby Jazz</h1>
   <ul className={mobileMenu? '' :'hide-mobile-menu' }>
    <li><Link to="about" smooth={true} offset={-60} duration={500}>About</Link></li>
    <li><Link to="skills" smooth={true} offset={-60} duration={500}>Skills</Link></li>
    <li><Link to="certificates" smooth={true} offset={-60} duration={500}>Certificates</Link></li>
    <li><Link to="projects" smooth={true} offset={-60} duration={500}>Projects</Link></li>
    <li><Link to="contact" smooth={true} offset={-60} duration={500}>Contact</Link></li>
  </ul>
  <span className="material-symbols-outlined menu-icon" onClick={()=>setMobileMenu(prev => !prev)}>menu</span>
</nav>

  )
}

export default NavBar