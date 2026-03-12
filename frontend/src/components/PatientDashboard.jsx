import { IoHomeOutline } from "react-icons/io5";
import { LuCalendarCheck } from "react-icons/lu";
import { TbMessageDots } from "react-icons/tb";
import { MdOutlineHelpOutline } from "react-icons/md";

import { MdOutlineSpaceDashboard } from "react-icons/md";
import { FaRegUser } from "react-icons/fa6";
import { FaClockRotateLeft } from "react-icons/fa6";
import { FaRegPlusSquare } from "react-icons/fa";
import { FaVectorSquare } from "react-icons/fa6";
import { MdLogout } from "react-icons/md";
import { IoChatbubblesOutline } from "react-icons/io5";
import { TbTopologyComplex } from "react-icons/tb";


import React from "react";

const PatientDashboard = () => {
  return (
    <>
      <div>
        <div className=" flex justify-end pr-12 text-[#045366] py-3 relative">
          <ul
            className="flex gap-6 text-lg"
            style={{ fontFamily: "'Inria Serif', serif" }}
          >
            <li className="flex items-center gap-2">
              {" "}
              <IoHomeOutline className="text-xl" />
              Home
            </li>
            <li className="flex items-center gap-2">
              <LuCalendarCheck className="text-xl" /> My Appointments
            </li>
            <li className="flex items-center gap-2">
              {" "}
              <TbMessageDots className="text-xl" />
              Messages
            </li>
            <li className="flex items-center gap-2">
              {" "}
              <MdOutlineHelpOutline className="text-xl" />
              Help
            </li>
          </ul>
        </div>
      </div>

     
         <div className=" absolute top-20 z-10 bg-gradient-to-r from-[#CFF1F9] to-[#4591A3] w-[18rem] h-[70rem] flex flex-col items-center justify-center">
        <h1
          style={{ fontFamily: '"Abhaya Libre", serif' }}
          className="text-[2rem] text-[#095365] text-center font-extrabold mt-0 mb-20"
        >
          YourHospital
        </h1>

        <div className="bg-[#BDBFC06E] flex py-2 items-center gap-4 justify-center mb-20 w-full">
          <div className="w-[3rem] h-[3rem] rounded-full bg-red-600 ">
            <h1></h1>
            <img src="" />
          </div>
          <p
            className="text-[1rem] font-bold"
            style={{ fontFamily: "'Inria Serif', serif" }}
          >
            Patient Name
          </p>
        </div>
        <ul
          className="text-sm text-[#095365] font-medium text-center"
          style={{
            fontFamily: "'Inter', sans-serif",
            lineHeight: 1,
            letterSpacing: "0",
          }}
        >
          <li className="flex  items-center gap-3 text-center mb-10">
            <MdOutlineSpaceDashboard className="text-[1.8575rem]" />
            Dashboard
          </li>
          <li className="flex items-center gap-3  mb-10">
            <FaRegUser className="text-[1.8575rem]" />
            My Profile
          </li>
          <li className="flex items-center gap-3  mb-10">
            <FaClockRotateLeft className="text-[1.8575rem]" />
            Medical History
          </li>
          <li className="flex items-center gap-3  mb-10">
            <FaRegPlusSquare className="text-[1.8575rem]" />
            Recommended Hospital
          </li>
          <li className="flex items-center gap-3  mb-10">
            <TbTopologyComplex className="text-[1.8575rem]" />
            Government schemes
          </li>
          <li className="flex items-center gap-3  mb-36">
            <IoChatbubblesOutline className="text-[1.8575rem]" />
            Chapt with RM
          </li>
          <li className="flex items-center gap-3  mb-10">
            <FaVectorSquare className="text-[1.8575rem]" />
            Settings
          </li>
          <li className="flex items-center gap-3  mb-10">
            <MdLogout className="text-[1.8575rem]" />
            Logout
          </li>
        </ul>
      </div>


      <div className=" ml-[18rem] px-14">
        <h1 className="text-3xl font-extrabold mb-3"style={{ fontFamily: "'Inter', sans-serif" }}>Dashboard</h1>
        <h3 className='mb-6 text-lg text-[#147A92]'style={{ fontFamily: "'Inter', sans-serif" }}>Welcome Back</h3>

        <div>
            <div className="grid grid-cols-2 gap-14 ">
                <div className=" rounded-xl drop-shadow-[3px_8px_4px_rgba(0,0,0,0.25)] bg-white flex  flex-col pt-8  px-6">
                    <div className="mb-3 w-[6rem] h-[6rem] rounded-full bg-green-500 mx-auto">
                        <img src=""/>
                    </div>
                    <h1 className='text-center font-bold text-3xl ' style={{ fontFamily: "'Inria Serif', serif" }}>Patient Name</h1>
                    <p className="text-center text-[#4B4B4B] font-bold" style={{ fontFamily: "'Inria Serif', serif" }}>Age, Gender</p>
                    <div className="font-bold text-[#4B4B4B]" style={{ fontFamily: "'Inria Serif', serif" }}>
                        <div className="w-full  mt-6">
                        <p className="mb-4">Contact Number</p>
                        <p className="mb-4">Email</p>
                        <p className="mb-4">Location</p>
                        </div>
                    </div>
                </div>
                <div className=" rounded-xl drop-shadow-[3px_8px_4px_rgba(0,0,0,0.25)] bg-white flex  flex-col  pt-8  px-6 h-[24rem]">
                    <h1 className="font-bold text-2xl mb-6" style={{ fontFamily: "'Inria Serif', serif" }}>Hospital Name</h1>
                    <p  className="mb-1 font-bold text-[#4B4B4B]" style={{ fontFamily: "'Inria Serif', serif" }}>Distance</p>
                    <p  className="mb-1 font-bold text-[#4B4B4B]" style={{ fontFamily: "'Inria Serif', serif" }}>Treatment Availability</p>
                    <p  className="mb-1 font-bold text-[#4B4B4B]" style={{ fontFamily: "'Inria Serif', serif" }}>Cost Estimate</p>
                    <p  className=" mb-1 font-bold text-[#4B4B4B]" style={{ fontFamily: "'Inria Serif', serif" }}>Success rate</p>
                    <p  className="mb-10 font-bold text-[#4B4B4B]" style={{ fontFamily: "'Inria Serif', serif" }}>Eligible Government Scheme </p>
                    <button className=" mb-3 bg-[#147A92] font-bold text-[#FBFBFB] py-2 rounded-full" type="bitton">View More</button>
                    <button className="mb-6 bg-[#147A92] font-bold text-[#FBFBFB] py-2 rounded-full" type="bitton">Book an Appointment</button>
                </div>
            </div >
            <div className="grid grid-cols-2 gap-14  mt-14">
                <div className="bg-white h-[24rem] px-6 pt-10 rounded-xl drop-shadow-[3px_8px_4px_rgba(0,0,0,0.25)]">
                <h1 className="font-bold text-2xl mb-6" style={{ fontFamily: "'Inria Serif', serif" }}>Medical History</h1>
                <ul style={{ fontFamily: "'Inria Serif', serif" }} className="font-bold text-[#4B4B4B] list-disc ml-12">
                    <li>List of illness / diseases</li>
                    <li>Treatments taken</li>
                    <li>Prescriptions (upload / view)</li>
                    <li>Allergy Information</li>
                </ul>
                <button className="mt-14 mx-auto bg-[#147A92] text-[#FBFBFB] px-12 py-8 text-xl font-bold rounded-lg"style={{ fontFamily: "'Inria Serif', serif" }} type="button">Upload new  medical records</button>
            </div>
            <div className="bg-white h-[24rem] px-6 pt-10 rounded-xl drop-shadow-[3px_8px_4px_rgba(0,0,0,0.25)]">
               <h1 className="font-bold text-2xl mb-6" style={{ fontFamily: "'Inria Serif', serif" }}>Relationship Manager Info</h1> 
               <div className="flex items-center gap-4 mb-6">
                <div className="bg-red-400 w-[3.5rem] h-[3.5rem] rounded-full">
                    <img src=""/>
                </div>
                <p style={{ fontFamily: "'Inria Serif', serif" }} className="font-bold text-xl">Assigned RM</p>
               </div>
               <p style={{ fontFamily: "'Inria Serif', serif" }} className="mb-3 font-bold text-[#4B4B4B]">Contact Number</p>
               <p style={{ fontFamily: "'Inria Serif', serif" }} className="font-bold text-[#4B4B4B]">Availabilty status</p>
               <div className="flex gap-5 mt-14">
                <button style={{ fontFamily: "'Inria Serif', serif" }} className="w-[10rem] text-lg text-bold text-[#FBFBFB] bg-[#147A92] px-4 py-2 rounded-full" type="button">Chat Now</button>
                <button style={{ fontFamily: "'Inria Serif', serif" }} className="w-[10rem] text-lg text-bold text-[#FBFBFB] bg-[#147A92] px-4 py-2 rounded-full" type="button">Schedule Call</button>
               </div>
            </div>
            </div>
        </div>
      </div>
    
    </>
  );
};

export default PatientDashboard;
