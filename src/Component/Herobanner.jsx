import React from 'react';
import { useState } from 'react';

const Herobanner = ({handleSearch}) => {
    
  const [searchText, setSearchText] = useState('')
    return (
        <div>
           <div className='my-4' >
            <h1 className='text-center text-2xl font-bold'>Dependable Care, Backed by Trusted <br />Professionals.</h1>
           <p className='text-center mt-1 '>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a <br /> routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
           
            <form onSubmit={e => {
            handleSearch(e, searchText)
            // reset input state
            setSearchText('')
          }} className='flex flex-col md:flex-row justify-center items-center mt-4 gap-2 '>
            <input  value={searchText}
            onChange={e => setSearchText(e.target.value)}
            type='text'
            placeholder='Search any doctor'  className="input-primary rounded-full border-2 border-blue-200 w-2/3 p-2.5 shadow-sm " />
            <button className="btn btn-primary rounded-2xl">Search</button>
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
