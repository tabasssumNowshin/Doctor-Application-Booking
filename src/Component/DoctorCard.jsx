import React from 'react';
import { FaRegRegistered } from "react-icons/fa";
import { Link } from 'react-router';
const DoctorCard = ({ doctor }) => {
   const {id, name, image, education,experience,registration_number } = doctor || {}
  return (
    <div className='' >
    <div className='card bg-white w-[320px] rounded-2xl  shadow-sm mt-10 mx-4'>
      <figure>
        <img className='h-[250px] w-[265px] mt-6 mb-4 rounded-3xl' src={image} alt=' ' />
      </figure>
      <div className='flex gap-2'>
        <button className='btn bg-[#09982F20] rounded-full ml-2 mt-2 text-[#09982F]'>Available</button>
      <button  className='btn px-2 ml-2 mt-2 bg-[#176AE520] text-[#176AE5] rounded-full'>{experience} experience</button>
      </div>
      {/* name */}
      <div className='card-body '>
        <h2 className='card-title font-bold'>{name}</h2>
        <p className='text-lg'>{education}</p>
        <div className="border-dashed w-full border-t border-[#0F0F0F]/20"></div>
      

        <div className="flex gap-2 ">
          <FaRegRegistered size={20} className='my-2' />
          <p className="text-[#0F0F0F]/70 font-medium text-lg my-1">
            Reg No: {registration_number}
          </p>
        </div>
        <div className="border-dashed w-full border-t border-[#0F0F0F]/20 mb-2"></div>
    <div className="card-actions justify-center">
        <Link to={`/doctordetails/${id}`}
        onClick={() => window.scrollTo(0, 0)}>
      <button className="btn btn-outline btn-primary rounded-full ">View Details</button>
      </Link>
    </div>
  </div>
</div>
        </div>
    );
};

export default DoctorCard;