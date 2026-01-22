import React from 'react'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
    <div className='bg-slate-200'>
        <div className='container mx-auto  h-full py-10 px-2 flex flex-col md:flex-row items-center justify-center gap-10  md:gap-30'>
            {/* hero left */}
            <div className='flex flex-col items-start px-5'>
                <h1 className='text-3xl sm:text-5xl md:text-6xl font-bold text-gray-800 max-w-120 md:w-full'>Lessons and insights <span className='text-green-600'>from 8 years</span></h1>
                <p className='mt-4 text-gray-500'>Where to grow your business as a photographer: site or social media?</p>
                <button className='px-8 py-3 bg-green-600 text-white rounded mt-2 cursor-pointer'>Register</button>
            </div>

            {/* hero right */}
            <div>
                <img src={assets.hero} alt="" />
            </div>
        </div>
    </div>
  )
}

export default Hero