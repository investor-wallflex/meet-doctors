import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div>
        <div className='text-center text-2xl pt-10 text-gray-500'>
          <p>CONTACT <span className='text-gray-700 font-semibold'>US</span></p>
        </div>
        <div className='my-10 flex flex-col  justify-center md:flex-row gap-10 mb-28 text-sm'>
          <img className='w-full md: max-w-[360px]' src={assets.contact_image} alt="" />
          <div className='flex flex-col justfy-center gap-6 item-start'>
            <p className='font-semibold text-lg text-gray-600'>Our Headquarters</p>
            <p className='text-gray-500'>Lekki Phase 1, Eti-Osa, Lagos State, Nigeria</p>
            <p className='text-gray-500'>Tel: +234 90 3537 5109 <br /> mustaphasharafa70@gmail.com</p>
            <p className='font-semibold text-lg text-gray-600'>Careers At Meet Doctors</p>
            <p className='text-gray-500'>Learn more about our team and career opportunities</p>
            <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>Explore Jobs</button>
          </div>
        </div>
    </div>
  )
}

export default Contact