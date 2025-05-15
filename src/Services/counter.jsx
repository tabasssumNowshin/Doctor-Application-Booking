
import React from "react";
import CountUp from "react-countup"


const Counter = () => {
  return (
    <>
      <div className="bg-white rounded-2xl px-12 py-10">
        <img src="../C001-assets/success-doctor.png" alt="" />
        <div className="text-2xl font-bold my-4">
          <CountUp end={199} duration={10} />+
        </div>
        <p className="text-[#0F0F0F]/60 text-2xl font-semibold  ">
          Total Doctors
        </p>
      </div>

      <div className="bg-white rounded-2xl px-12 py-10">
        <img src="../C001-assets/success-review.png" alt="" />
        <div className="text-2xl font-bold my-4">
          <CountUp end={467} duration={10} />+
        </div>
        <p className="text-[#0F0F0F]/60 text-2xl font-semibold  ">
          Total Reviews
        </p>
      </div>

      <div className="bg-white rounded-2xl px-12 py-10">
        <img src="../C001-assets/success-patients.png" alt="" />
        <div className="text-2xl font-bold my-4">
          <CountUp end={1900} duration={10} />+
        </div>
        <p className="text-[#0F0F0F]/60 text-2xl font-semibold  ">Patients</p>
      </div>

      <div className="bg-white rounded-2xl px-12 py-10">
        <img src="../C001-assets/success-staffs.png" alt="" />
        <div className="text-2xl font-bold my-4">
          <CountUp end={300} duration={10} />+
        </div>
        <p className="text-[#0F0F0F]/60 text-2xl font-semibold  ">
          Total Stuffs
        </p>
      </div>
    </>
  );
}; 

export default Counter;
