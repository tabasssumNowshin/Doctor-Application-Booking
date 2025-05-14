import React from 'react';
import DoctorCard from './DoctorCard';
import { useEffect } from 'react';
import { useState } from 'react';

const Doctorcontainer = ({doctors}) => {
    const [displaydoctor, setDisplaydoctor] = useState([])
  const [viewAll, setviewAll] = useState(false)
  useEffect(() => {
    if (viewAll) {
      setDisplaydoctor(doctors)
    } else {
      setDisplaydoctor(doctors.slice(0, 6))
    }
  }, [doctors, viewAll])
    
    
    return (
        <div className=' py-12'>
            <div >
            <h1 className='text-xl font-bold text-center'>Our Best Doctors</h1>
            <p className='text-center'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a <br /> routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 '>
                 {displaydoctor.map(doctor => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}

            </div>
        
        <button 
        onClick={() => {
          setviewAll(prv => !prv)
          if (viewAll) window.scrollTo(0, 400)
        }}
     className="btn  btn-primary mt-4 rounded-full ">{viewAll ? 'View Less Doctor' : 'View All Doctor'} </button>
        
            
            
        </div>
        </div>
    );
};

export default Doctorcontainer;