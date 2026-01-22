import React from 'react'
import { assets } from '../assets/assets'
import { SiMinutemailer } from "react-icons/si";


const Footer = () => {
  return (
    <div className='bg-[#100c0c] w-full text-white py-10'>
        <div className='container mx-auto px-2 flex flex-col gap-5 md:flex-row items-start md:items-center'>
            <div className='flex-1 flex flex-col px-10 md:px-0 gap-5'>
                <img src={assets.logoDark} alt="" className='max-w-50'/>
                <p className='text-sm md:text-base'>Copyright © 2020 Nexcent ltd. <br /> All rights reserved</p>
                <img src={assets.socilLinks} alt="" className='max-w-50' />
            </div>

            <div className='flex justify-between flex-col md:flex-row px-10 md:px-0 gap-4 items-start flex-1'>
                <div className='flex flex-col gap-4'>
                    <h2 className='text-2xl font-semibold'>Company</h2>
                    <ul className='text-sm flex flex-col gap-2'>
                        <li className='cursor-pointer hover:text-[#d0d0cb]'>About</li>
                        <li className='cursor-pointer hover:text-[#d0d0cb]'>Blog</li>
                        <li className='cursor-pointer hover:text-[#d0d0cb]'>Contact Us</li>
                        <li className='cursor-pointer hover:text-[#d0d0cb]'>Pricing</li>
                        <li className='cursor-pointer hover:text-[#d0d0cb]'>Testimonials</li>
                    </ul>
                </div>
                <div className='flex flex-col gap-4'>
                    <h2 className='text-2xl font-semibold'>Support</h2>
                    <ul className='text-sm flex flex-col gap-2'>
                        <li className='cursor-pointer hover:text-[#d0d0cb]'>Help Center</li>
                        <li className='cursor-pointer hover:text-[#d0d0cb]'>Terms of services</li>
                        <li className='cursor-pointer hover:text-[#d0d0cb]'>Legal</li>
                        <li className='cursor-pointer hover:text-[#d0d0cb]'>Privacy Policy</li>
                        <li className='cursor-pointer hover:text-[#d0d0cb]'>Status</li>
                    </ul>
                </div>
                <div className='flex flex-col gap-4'>
                    <h2 className='text-2xl font-semibold'>Stay up to date</h2>
                    <div className='bg-[#b7b2b27d] flex items-center px-2 rounded-xl'>
                        <input type="email" placeholder='Your Email Address' className='p-2 w-full border-none outline-none' />
                        <SiMinutemailer className='text-xl' />
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer