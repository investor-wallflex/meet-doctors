import React from 'react'

const Footer = () => {
  return (
    <div className='md:mx-10'>
        <div className="grid grid-cols-1 sm:grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
            {/* {----left section} */}
            <div>
            <p className='text-2xl font-bold text-blue-600 tracking-wide mb-5 w-40'>Meet Doctors</p>
            <p className='w-full md:w-2/3 text-gray-600 '>Connecting patients with care, made simple. <br />Smart booking for better healthcare.</p>
            </div>

            {/* {----center section} */}
            <div>
                <p className='text-xl font-medium mb-5'>COMPANY</p>
                <ul className='flex  flex-col gap-2 text-gray-600'>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Contact</li>
                    <li>Privacy policy</li>
                </ul>
            </div>

            {/* {----right section} */}
            <div>
                <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                <ul  className='flex  flex-col gap-2 text-gray-600'>
                    <li>+234 90 2537 5109</li>
                    <li>mustaphasharafa70@gmail.com</li>
                </ul>
            </div>

        </div>

        <div className='pt-4 text-center text-sm text-gray-500'>
            {/* {----copy right text} */}
            <hr />
            <p className='py-5 text-sm text-center'> © {new Date().getFullYear()} Meet Doctors. All rights reserved.</p>
        </div>
    </div>
  )
}

export default Footer