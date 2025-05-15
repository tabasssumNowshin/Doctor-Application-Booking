
import React from 'react';
import { Link } from 'react-router';

const Nodoctor = () => {
    return (
        <div className='bg-white max-w-screen-2xl mx-auto px-8 md:px-12 lg:px-16 xl:px-24 mt-4 rounded-2xl'>
            <div className='flex flex-col items-center justify-center'>
                <h1 className='text-3xl font-bold mt-10'>No Doctor Found!</h1>
                <p className='mt-4 text-lg text-gray-500'>No Doctor Found For The Given ID</p>
                <Link to={"/"}>
                    <button className='bg-[#176AE5] text-white text-lg font-semibold px-6 py-3 my-6 rounded-full cursor-pointer'>View All Doctors</button>
                </Link>
            </div>
        </div>
    );
};

export default Nodoctor;
