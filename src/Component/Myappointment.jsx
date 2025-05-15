import React, { useEffect, useState } from "react";
import { useLoaderData, useParams, useNavigate } from "react-router";
import { bookAppointment, getBookedAppointments } from "../utils";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const Myappointment = () => {
    const doctorsData = useLoaderData();
    const { id } = useParams();
    const navigate = useNavigate();
    const singleDoctor = doctorsData.find(doctor => doctor.id === parseInt(id));
    const { name, availability } = singleDoctor || {};
    const [isBooked, setIsBooked] = useState(false);

    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const currentDay = daysOfWeek[new Date().getDay()];

    const isAvailableToday = availability.includes(currentDay);

    useEffect(() => {
        const bookedAppointments = getBookedAppointments();
        const Booked = bookedAppointments.find(app => app.id === singleDoctor.id);
        setIsBooked(Booked);
    }, [singleDoctor]);

    const handleBookAppointment = () => {
        if (!isAvailableToday) {
            toast.error(
                `${name} is not available today. Please check back another day.`
            );
        } else if (isBooked) {
            toast.error(`You have already booked an appointment with ${name}`);
        } else {
            bookAppointment(singleDoctor);
            setIsBooked(true);
            toast.success(`${name} Appointment with  booked successfully`);
            setTimeout(() => {
    navigate("/mybooking");
}, 1000); 
            
        }
    };

    const getButtonStyle = () => {
        if (isBooked) {
            return "bg-green-600";
        }
        return isAvailableToday ? "bg-[#176AE5]" : "bg-gray-500 cursor-not-allowed";
    }

    const getButtonText = () => {
        if (isBooked) {
            return "Appointment Booked Successfully";
        }
        return isAvailableToday ? "Book Appointment Now" : "Appointment Can't Be Booked Now";
    }

    return (
        <div className="bg-white max-w-screen-2xl mx-auto px-8 md:px-12 lg:px-16 xl:px-24 mt-20 rounded-3xl mb-20">
            <h1 className="text-3xl font-bold text-center pt-4">
                Book an Appointment
            </h1>
            <hr className=" border-t border-dashed border-gray-300 my-2 lg:my-4" />
            <div className="lg:flex justify-between items-center ">
                <p className="text-lg font-bold">Availability</p>
                <p
                    className={`text-lg font-medium mt-2.5 ${
                        isAvailableToday
                            ? "bg-[#09982F10] text-[#09982F] border-[#09982F10]"
                            : "bg-[#FF313110] text-[#FF3131] border-[#FF313110]"
                    }
                                rounded-full border-1 px-4 py-2`}
                >
                    {isAvailableToday
                        ? "Doctor Available Today"
                        : "Doctor Not Available Today"}
                </p>
            </div>
            <div className=" border-t border-dashed border-gray-300 my-2 lg:my-4" />
            <p className="bg-[#FFA0001A] text-[#FFA000] text-lg font-medium  lg:px-4 lg:py-2.5 mt-4 rounded-2xl lg:rounded-full border-1 border-[#FFA00020]">
                ⓘ Due to high patient volume, we are currently accepting
                appointments for today only. We appreciate your understanding
                and cooperation.
            </p>
            <button
                onClick={()=>{handleBookAppointment();window.scrollTo(0, 400)} }
                className={`${getButtonStyle()} cursor-pointer rounded-2xl lg:rounded-full w-full text-white text-xl px-2 py-4 mt-10 mb-6`}
            >
                {getButtonText()}
            </button>
             <ToastContainer />
        </div>
    );
};

export default Myappointment;