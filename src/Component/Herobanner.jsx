import React from 'react';
import { useState } from 'react';

const Herobanner = ({handleSearch}) => {
    
  const [searchText, setSearchText] = useState('')
    return (
        <div>
           <div className='my-4' >
            <h1 className='text-center text-2xl font-bold'>Dependable Care, Backed by Trusted <br />Professionals.</h1>
           <p className='text-center mt-1 '>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a <br /> routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
           
            <form
                onSubmit={(e) => {
                    handleSearch(e, searchText);
                    setSearchText("");
                    window.scrollTo(0, 900);
                }}
                className="flex flex-col lg:flex-row items-center justify-center gap-2 lg:gap-4 mb-6"
            >
                <input
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    className="p-[10px] lg:p-[18px] bg-white stroke-[#D1D5DB] rounded-[99px] w-9/10 lg:w-4/10 font-jakarta-sans text-[14px] border border-gray-300"
                    type="text"
                    placeholder="Search any Doctor by Name or Speciality"
                />
                <input
                    className='className="btn bg-[#176AE5] rounded-[99px] font-jakarta-sans font-bold text-white px-[30px] py-2 lg:py-3 text-base lg:text-[20px]'
                    type="submit"
                    value="Search Now"
                />
            </form>
           </div>
           
           <div className='lg:flex gap-6 lg:mx-4 '> 
            <img src="C001-assets/banner-img-1.png" alt="" className='mx-auto md:mx-w-md' />
            <img src="C001-assets/banner-img-1.png" alt="" className='mx-auto md:mx-w-md hidden lg:block' />
           </div>
            
        </div>
    );
};

export default Herobanner;
