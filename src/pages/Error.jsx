import React from 'react';
import Navbar from '../Component/Navbar';
import Footer from '../Component/Footer';
import { Link } from 'react-router';

const Error = () => {
    return (
        <div>
            <Navbar/>
            <div className='max-w-screen-2xl mx-auto px-8 md:px-12 lg:px-16 xl:px-24'>
            
            <div className='flex flex-col justify-center items-center mt-20'>
                <p className='text-4xl text-pink-800 font-semibold'>Sorry...</p>
                <h1 className='text-9xl text-pink-800 font-bold mt-4'>404</h1>
                <h1 className='text-5xl text-pink-800 font-bold mt-2'>Page Not Found</h1>
                <Link to={"/"}>
                    <button className='bg-pink-600 text-white text-xl px-5 py-2 rounded-full mt-14 mb-14 cursor-pointer'>Back to Home</button>
                </Link>
            </div>
        </div>
            
            
            <Footer/>
            
        </div>
    );
};

export default Error;