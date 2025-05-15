import React from 'react';
import { FaFacebook } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import { Link } from 'react-router';

import { NavLink } from 'react-router';
const Footer = () => {
    return (
        <div>
            <footer className="footer footer-horizontal footer-center bg-base-200 text-base-content rounded p-10">
               <div className='flex'>
                    <img className='h-8 '  src='../C001-assets/logo.png'></img>
                    <Link to='/' className='text-2xl m-1 font-bold'>Phudu</Link>
                </div>
            
  <nav className="grid grid-flow-col gap-4 text-lg">
    
    <NavLink to='/' className={({ isActive }) =>
         isActive ? 'bg-sky-500' : ''
  }>Home</NavLink>
        
      
      
        <NavLink to='/mybooking' className={({ isActive }) =>
         isActive ? 'bg-sky-500' : ''
  }  >My-Booking</NavLink>
        
      
        <NavLink to='/blogs' className={({ isActive }) =>
         isActive ? 'bg-sky-500' : ''
  }>Blogs</NavLink>
        
      
        <NavLink to='/contact' className={({ isActive }) =>
         isActive ? 'bg-sky-500' : ''
  }>Contact Us</NavLink>
  
  </nav>
  <nav>
    <div className="grid grid-flow-col gap-4">
    <a href='https://www.facebook.com/share/19Um3kU9oX/?mibextid=qi2Omg'>
    <FaFacebook size='25' /></a>
    <a href='nusaiba4047@gmail.com'>
   <SiGmail size='25' /></a>
    <a href='https://www.linkedin.com/in/nowshin-tabassum-386221335/'
    >
    <FaLinkedin  size='25' /></a>

    <a href='https://github.com/tabasssumNowshin'>
    <FaGithub  size='25' /></a>
      
    </div>
  </nav>
  
</footer>
            
        </div>
    );
};

export default Footer;