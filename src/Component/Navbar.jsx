import React from 'react';
import { Link, NavLink } from 'react-router';

const Navbar = () => {
    return (
        <div className='bg-base-100 shadow-sm'>
<div className="navbar p-0  max-w-screen-2xl mx-auto px-8 md:px-12 lg:px-16 xl:px-24">               

  <div className="navbar-start py-8">
    <div className="dropdown">
      <div tabIndex={0} role="" className="cursor-pointer lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li>
        <NavLink to='/' className={({ isActive }) =>
         isActive ? 'bg-sky-500' : ''
  }>Home</NavLink>
        
      </li>
      <li>
        <NavLink to='/mybooking' className={({ isActive }) =>
         isActive ? 'bg-sky-500' : ''
  }  >My-Booking</NavLink>
        
      </li>
      <li>
        <NavLink to='/blogs' className={({ isActive }) =>
         isActive ? 'bg-sky-500' : ''
  }>Blogs</NavLink>
        
      </li>
      <li>
        <NavLink to='/contact' className={({ isActive }) =>
         isActive ? 'bg-sky-500' : ''
  }>Contact Us</NavLink>
        
      </li>
      
        
      </ul>
    </div>
    <div className='flex'>
        <img className='h-8 hidden lg:block'  src='../C001-assets/logo.png'></img>
        <Link to='/' className='text-2xl mx-1'>Phudu</Link>
    </div>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 gap-2 text-lg ">
      <li>
        <NavLink to='/' className={({ isActive }) =>
         isActive ? 'bg-sky-500' : ''
  }>Home</NavLink>
        
      </li>
      <li>
        <NavLink to='/mybooking' className={({ isActive }) =>
         isActive ? 'bg-sky-500' : ''
  }  >My-Booking</NavLink>
        
      </li>
      <li>
        <NavLink to='/blogs' className={({ isActive }) =>
         isActive ? 'bg-sky-500' : ''
  }>Blogs</NavLink>
        
      </li>
      <li>
        <NavLink to='/contact' className={({ isActive }) =>
         isActive ? 'bg-sky-500' : ''
  }>Contact Us</NavLink>
        
      </li>
      
    </ul>
  </div>
  <div className="navbar-end">
    <a className="btn btn-primary rounded-2xl">Emergency</a>
  </div>
</div>
            
        </div>
    );
};

export default Navbar;