import React from 'react'
import Title from './Title'
import { assets, featureData } from '../assets/assets'

const Feature = () => {

  return (
    <div className='container w-full  mx-auto my-5'>
        <Title title="Manage your entire community in a single system" text="Who is Nextcent suitable for?" />

        <div className='mt-5 md:mt-1 flex items-center justify-center flex-wrap gap-10'>
            {
                featureData.map((item, index) =>(
                <div key={index} className='w-70 h-80 md:h-70 rounded-2xl flex flex-col shadow-xl p-5 items-center justify-center text-center gap-4'>
                    <img src={item.icon} alt="" />
                    <h2 className='text-2xl px-4 font-semibold'>{item.title}</h2>
                    <p className='text-gray-600'>{item.text}</p>
                </div>
                ))
            }
        </div>

        <div className='flex items-center my-5 mt-4 md:mt-20 px-4 gap-10 flex-col md:flex-row'>
            {/* left side */}
            <div className='flex-1'>
                <img src={assets.faetureImage} alt="" />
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

export default Feature