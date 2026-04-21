import React from "react";
import Logo from '../assets/AyTech.jpg';
const Navbar=()=>{
    return(
        <div className="bg-black text-white px-8 md:px-16 lg:px-24">
            <div className="container py-2 flex justify-center md:justify-between items-center">
                <div className="hidden md:inline">
                    <img src={Logo} alt="AyTech Logo" className="h-20 w-auto object-contain"></img>
                </div>
                <div className="space-x-6 ">
                    <a href="#home"className="hover:text-gray-400">HOME</a>
                    <a href="#about"className="hover:text-gray-400">ABOUT ME</a>
                    <a href="#services"className="hover:text-gray-400">SERVICES</a>
                    <a href="#contact"className="hover:text-gray-400">CONTACT</a>
                </div>
                <button className="bg-gradient-to-r from-green-400 to-blue-500 text-white hidden md:inline transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full">Contact me</button>
            </div>
        </div>
    )
}
export default Navbar