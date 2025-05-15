import React, { useEffect, useState } from 'react';

import NoAppointment from '../Component/NoAppointment';

import { getBookedAppointments,removeAppointment } from '../utils';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Flowchart from '../Component/Flowchart';
import Bookappointment from '../Component/Bookappointment';


const Mybooking = () => {
    const [appointments, setAppointments] = useState([]);
    
    useEffect(() => {
        const storedAppointments = getBookedAppointments();
        setAppointments(storedAppointments);
    },[]);

    const handleRemoveAppointment = (id) => {
        const appointmentToRemove = appointments.find(app => app.id === id);
        const doctorName = appointmentToRemove?.name || "Doctor";

        removeAppointment(id);
        setAppointments(getBookedAppointments());

        toast.success(`${doctorName} Appointment with  cancelled successfully`);
    }

    return (
        <div>
            {
                appointments.length > 0 ? (
                    <div className='max-w-[380px] mx-auto lg:max-w-[1440px] lg:mt-25'>
                        <div className='mt-14 mb-25 bg-white'>
                            <Flowchart appointments={appointments} />
                        </div>
                        <div className='flex flex-col items-center justify-center'>
                            <h1 className='text-4xl font-extrabold'>My Today Appointments</h1>
                            <p className='mt-4'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.</p>
                        </div>
                        {
                            appointments.map(appointment => <Bookappointment key={appointment.id} appointment={appointment} handleRemoveAppointment={handleRemoveAppointment} />)
                        }
                    </div>
                ) : (
                    <NoAppointment />
                )
            }
            <ToastContainer />
        </div>
    );
};

export default Mybooking;