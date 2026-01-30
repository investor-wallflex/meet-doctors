import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>
        <div className='text-center text-2xl pt-10 text-gray-500'>
          <p>ABOUT <span className='text-gray-700 font-medium'>US</span></p>
        </div>

        <div className='my-10 flex flex-col md:flex-row gap-12'>
          <img className='w-full md:max-w-[360px]' src={assets.about_image} alt="" />
          <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
            <p>Meet Doctor is a digital healthcare app designed to make accessing trusted medical advice simple, fast, and convenient. Our goal is to bridge the gap between patients and qualified doctors through technology.</p>
            <p>The app connects users with experienced and licensed medical professionals who are committed to providing accurate guidance, compassionate care, and reliable health support. Whether you need a quick consultation, follow-up advice, or general health information, Meet Doctor puts quality care at your fingertips.</p>
            <p>We believe healthcare should be:</p>
            <li>Accessible anytime, anywhere</li>
            <li>Easy to understand</li>
            <li>Patient-focused and secure</li>
            <b className='text-gray-800'>Our Vision</b>
            <p>To make quality healthcare accessible, affordable, and convenient for everyone through digital innovation.</p>
          </div>
        </div>
        <div className='text-xl my-4'>
          <p>WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span></p>
        </div>
        <div className='flex flex-col md:flex-row mb-20'>
          <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-500 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
            <b>Secure & Confidential</b>
            <p>Your health data and conversations are protected</p>
          </div>
          <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-500 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
             <b>Qualified Doctors</b>
            <p>Connect with licensed and experienced medical professionals</p>
          </div>
          <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-500 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
             <b>Patient-Centered Care</b>
            <p>Focused on understanding and supporting your needs</p>
          </div>
        </div>
    </div>
  )
}

export default About