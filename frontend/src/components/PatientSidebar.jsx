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

import { Outlet } from 'react-router-dom';

export default function PatientSidebar(){
    return(
        <div className="flex">
         <div>
            <div className=" flex justify-end pr-12 text-[#045366]">
                <ul className="flex gap-4">
                <li className="flex items-center gap-2"> <IoHomeOutline />Home</li>
                <li className="flex items-center gap-2"><LuCalendarCheck /> My Appointments</li>
                <li className="flex items-center gap-2"> <TbMessageDots />Messages</li>
                <li className="flex items-center gap-2"> <MdOutlineHelpOutline />Help</li>
                </ul>
            </div>
        </div>

        <div className="bg-gradient-to-r from-[#CFF1F9] to-[#4591A3] w-[15rem] h-[60rem] flex flex-col items-center justify-center">
            <h1
            style={{ fontFamily: '"Abhaya Libre", serif' }}
            className="text-[2rem] text-[#095365] text-center font-extrabold mt-[3rem] mb-20"
            >YourHospital</h1>

                <div className="bg-[#BDBFC06E] flex py-2 items-center  justify-center mb-20 w-full">
                <div className="w-[2rem] h-[2rem] rounded-full bg-red-600 ">
                    <h1>hi</h1>
                    <img src=""/>
                </div>
                <p className="text-[1rem] font-bold"
                style={{ fontFamily: "'Inria Serif', serif" }}
                >Patient Name</p>
                </div>
                <ul
                className="text-sm text-[#095365] font-medium "
                style={{ fontFamily: "'Inter', sans-serif", lineHeight: 1, letterSpacing: "0" }}
                >
                    <li className="flex  items-center gap-3 text-center mb-10"><MdOutlineSpaceDashboard className="text-[1.8575rem]"/>Dashboard</li>
                    <li className="flex items-center gap-3  mb-10"><FaRegUser className="text-[1.8575rem]" />My Profile</li>
                    <li className="flex items-center gap-3  mb-10"><FaClockRotateLeft className="text-[1.8575rem]"/>Medical History</li>
                    <li className="flex items-center gap-3  mb-10"><FaRegPlusSquare className="text-[1.8575rem]"/>Recommended Hospital</li>
                    <li className="flex items-center gap-3  mb-10"><TbTopologyComplex className="text-[1.8575rem]"/>Government schemes</li>
                    <li className="flex items-center gap-3  mb-36"><IoChatbubblesOutline className="text-[1.8575rem]" />Chapt with RM</li>
                    <li className="flex items-center gap-3  mb-10"><FaVectorSquare className="text-[1.8575rem]"/>Settings</li>
                    <li className="flex items-center gap-3  mb-10"><MdLogout className="text-[1.8575rem]"/>Logout</li>
                </ul>

        </div>
        <div className="flex-1 min-h-screen overflow-y-auto bg-white">
        <Outlet />
      </div>
        </div>
    )
}