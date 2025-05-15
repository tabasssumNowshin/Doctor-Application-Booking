import React from 'react';
import { useState } from 'react';

const Herobanner = ({handleSearch}) => {
    
  const [searchText, setSearchText] = useState('')
    return (
        <div className=' mt-6'>
           <div className='mb-10 '>
            <div className=' pt-8 ' >
            <h1 className='text-center text-3xl font-bold '>Dependable Care, Backed by Trusted <br />Professionals.</h1>
           <p className='text-center mt-1 text-lg '>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a <br /> routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
           
            <form
                onSubmit={(e) => {
                    handleSearch(e, searchText);
                    setSearchText("");
                    window.scrollTo(0, 900);
                }}
                className="flex flex-col lg:flex-row items-center justify-center gap-2 lg:gap-4 mt-6 mb-8"
            >
                <input
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    className="px-10 mb-2 lg:mb-0 lg:px-50 py-2 rounded-full shadow-sm border border-gray-300"
                    type="text"
                    placeholder="Search any Doctor"
                />
                <input
                    className='btn bg-[#176AE5] px-6 py-2 rounded-full font-bold text-white  '
                    type="submit"
                    value="Search Now"
                />
            </form>
           </div>
           
           <div className='lg:flex mx-4'> 
            <img src="C001-assets/banner-img-1.png" alt="" className='mx-auto md:mx-w-md' />
            <img  src="C001-assets/banner-img-2.jpg" alt="" className='mx-auto md:mx-w-md hidden lg:block w-[550px] h-[350px] rounded-2xl' />
           </div>
            
           </div>
        </div>
    );
};

export default Herobanner;
