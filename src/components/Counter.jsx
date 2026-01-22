import React from 'react'
import { assets, counterData } from '../assets/assets'

const Counter = () => {
    return (
        <div className='container mx-auto px-2 py-5 my-5 md:my-10'>
            <div className='flex flex-col md:flex-row gap-5 px-2'>
                <div className='flex-1 flex flex-col gap-4'>
                    <h1 className='text-2xl sm:text-4xl font-semibold'>Helping a local <br /> <span className='text-green-600'>business reinvent itself</span></h1>
                    <p className='text-sm sm:text-base'>We reached here with our hard work and dedication</p>
                </div>

                <div className='flex-1 grid grid-cols-2 grid-rows-2 items-center gap-5 md:gap-10 pt-4 md:pt-0'>
                    {
                        counterData.map((item, index) => (
                            <div key={index} className='gap-4 inline-flex'>
                                <div>
                                    <img src={item.icon} alt="" />
                                </div>
                                <div>
                                    <p className='text-xl font-semibold'>{item.num}</p>
                                    <p className='text-sm md:text-base'>{item.text}</p>
                                </div>
                            </div>
                        ))
                    }
                </div>

            </div>
            <div className='flex items-center my-5 mt-15 px-4 gap-10 flex-col md:flex-row'>
                {/* left side */}
                <div className='flex-1'>
                    <img src={assets.counterImage} alt="" />
                </div>

                {/* right side */}
                <div className='flex-1 flex gap-4 flex-col items-start'>
                    <h2 className='text-2xl sm:text-4xl font-semibold'>The unseen of spending three years at Pixelgrade</h2>
                    <p className='text-sm sm:text-base'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.</p>
                    <button className='px-8 py-3 bg-green-600 text-white rounded'>Learn More</button>
                </div>
            </div>
        </div>
    )
}

export default Counter