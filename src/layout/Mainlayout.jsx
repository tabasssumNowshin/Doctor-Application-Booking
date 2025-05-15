import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Component/Navbar';
import Footer from '../Component/Footer';
import Service from '../Services/Service';



const Mainlayout = () => {
    return (
        <>
            <div className='bg-gray-200'>
              <Navbar/>
            
            <div className='min-h-[calc(100vh-116px)]'>
              <div >
                <div className='max-w-screen-2xl mx-auto px-8 md:px-12 lg:px-16 xl:px-24 '>               
                <Outlet/> 
              </div> 
              </div>   
            </div>  
            <Service/>  
            <Footer/>
            </div>
      
            
        </>
    );
};

export default Mainlayout;