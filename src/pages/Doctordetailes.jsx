import React from 'react';

import { useLoaderData, useParams } from 'react-router'
import Myappointment from '../Component/Myappointment';


const Doctordetailes = () => {
    
  
  const data = useLoaderData()
  const { id } = useParams()
  const singleDoctor = data.find(doctor => doctor.id === parseInt(id))
  const { name,image,education,specialties
,designation,workplace,experience,registration_number,fee,availability
} = singleDoctor || {}
  
  
  

 return (
    <div className='mb-36' >
        
        <div className='bg-white px-2 py-2 mt-4 rounded-2xl'>
          <h1 className='text-2xl font-bold text-center mt-8 '>Doctor's Profile Details</h1>
        <p className='font-medium mt-4 mb-32 text-center '><span className='font-bold text-red-500 text-lg'>{name}</span> is a highly skilled and board-certified dermatologist with over {experience} of experience specializing in {specialties}. She completed her medical education with {education} and has been dedicated to providing advanced and personalized skin care solutions.</p>
        </div>

        <div className='mt-10'>
            <div className="card lg:h-[500px] p-6 lg:card-side bg-base-200 shadow-sm">
  <figure>
    <img
      className='' src={image}
      alt="Album" />
  </figure>
  <div className="ml-8 mt-8">
    <h2 className="card-title font-bold text-2xl">{name}</h2>
    <p className='text-xl '>{education}</p>
    <p className='mt-2 text-lg'><span className='text-lg font-medium'>Specialities: </span>{specialties}</p>
    <p className='text-lg'><span className='font-medium text-lg'>Designation:</span>{designation}</p>
    <p className='text-lg'><span className='font-medium text-lg'>experience:</span>{experience}</p>
    <p className='text-lg'><span className='font-medium text-lg'>Working at : <br/></span>{workplace}</p>
    <div className="border-dashed w-full border-t border-[#0F0F0F] mt-8"></div>
    <p className='my-4'><span className='font-medium text-lg'>Reg.no:</span> {registration_number}</p>
    <div className="border-dashed w-full border-t border-[#0F0F0F] mt-4"></div>
     <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 mt-6">
        <p className="font-medium text-lg">Availability:</p>
        {
            availability.map((day, index) => (
                                
            <p key={index} className="bg-[#FFA0001A] text-[#FFA000] text-[14px] font-medium px-3.5 py-2 rounded-[99px] border-1 border-[#FFA000]/20">
            {day}</p>
           ))
        }
                        
                        
      </div>
      <p className='mt-6 text-blue-400 font-medium text-lg'>,<span className='font-bold text-xl'>Consultation Fee: </span>Taka {fee} <span className='text-black'>(incl.VAT)</span> Per Consultation</p>
    
    

    
    
  </div>
</div>
        </div>

    <Myappointment></Myappointment>    
    
    </div>

    
    
      
      
    
  );


}


export default Doctordetailes;