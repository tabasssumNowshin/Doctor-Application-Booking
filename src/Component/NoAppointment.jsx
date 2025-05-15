
import React from 'react';
import { Link } from 'react-router';

const NoAppointment = () => {
    return (
        <div className='max-w-screen-2xl mx-auto px-8 md:px-12 lg:px-16 xl:px-24 pt-8'>
            <div className='flex flex-col my-40 items-center justify-center bg-white p-10 rounded-2xl'>
                <h1 className='text-3xl font-bold'>You Haven't Booked Any Appointment Yet!</h1>
                <p className='font-medium mt-4'>Our platform connects you with verified, experienced doctors across various specialities - all at your convenience.</p>
                <Link to={"/"}>
                    <button className='bg-[#176AE5] text-white text-lg font-semibold px-5 py-3 rounded-xl mt-10 cursor-pointer'>Book An Appointment Now</button>
                </Link>
            </div>
        </div>
    );
};

export default NoAppointment;
