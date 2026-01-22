import React, { useEffect, useRef, useState } from 'react'
import './App.css'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Certificates from './components/Certificates'
const App = () => {
  const navRef = useRef(null)
  const [mobileMenu, setMobileMenu]= useState(false)

   useEffect(()=>{
        const handleClick = (e) => {
          if(mobileMenu && navRef.current && !navRef.current.contains(e.target)){setMobileMenu(false)}
        }
        document.addEventListener('click', handleClick)
        return () => {
          document.removeEventListener('click', handleClick)
        }
      },[mobileMenu])
  
  return (<div>
  
      <NavBar mobileMenu={mobileMenu} setMobileMenu={setMobileMenu} navRef={navRef}/>
   

<Hero/>
<About/>
<Skills/>
<Certificates />
<Projects/>
<Contact/>
<Footer/></div>
  )
}

export default App