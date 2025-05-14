import React from 'react';
import Herobanner from '../Component/Herobanner';
import Doctorcontainer from '../Component/Doctorcontainer'
import { useLoaderData } from 'react-router';
import { useState } from 'react';
const Home = () => {
    const data= useLoaderData();
    
  const [doctors, setdoctors] = useState(data)
  const handleSearch = (e, text) => {
    e.preventDefault()
    if (text === '') return setdoctors(data)
    const searcheddoctors = data.filter(
      doctor =>
        doctor?.name?.toLowerCase().split(' ').includes(text.toLowerCase()) ||
        doctor.brand?.toLowerCase().split(' ').includes(text.toLowerCase())
    )
    setdoctors(searcheddoctors)
  }
    

    return (
        <div className='bg-base-100'>
            <Herobanner handleSearch={handleSearch}/>
            <Doctorcontainer  doctors={doctors} />
            
        </div>
    );
};

export default Home;