import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Component/Navbar';
import Footer from '../Component/Footer';

const Mainlayout = () => {
    return (
        <>
            <Navbar/>
            <div></div>
            <Outlet></Outlet>           
            <Footer/>
      
            
        </>
    );
};

export default Mainlayout;