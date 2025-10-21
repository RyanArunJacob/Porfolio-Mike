import React from 'react'
import HeroImage from  "../assets/Mike .png"

const Hero = () => {
  return (
    <div className='bg-black text-white text-center py-16'>
        <img src={HeroImage} alt="" 
        className='mx-auto nb-8 w-48 h-48 rounded-full object-cover transform
        transition-transform duration-300 hover hover:scale-105'/>
        <h1 >
           <span className= 'text-3xl font-bold'> I'm{" "}
            <span className='text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500'>Mike Wazowski</span>
            ,Scare-Assistant
            </span>
        </h1>
        <p className='text-2xl font-bold mt-4 text-1g text-gray-300'>
            I specialize in comedy, strategy, and logistics.
        </p>
        <div className='mt-8 space-x-4'>
            <button className='bg-gradient-to-r from-green-400 to-blue-500 text-white hidden md:inline 
            transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full'>Contact With Me</button>
            <button className='bg-gradient-to-r from-pink-500 to-yellow-500 text-white hidden md:inline 
            transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full'>Resume</button>
        </div>
    </div>
  )
}

export default Hero