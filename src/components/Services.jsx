import React from 'react'
import Title from './Title'

const Services = () => {
  return (
    <div className='container mx-auto'>
        <Title title="Caring is the new marketing" text="The Nexcent blog is the best place to read about the latest membership insights, trends and more. See who's joining the community, read about how our community are increasing their membership income and lot's more.​"/>

        <div className='my-10 mx-2 flex justify-center items-center flex-wrap gap-5'>
            <div className='w-80 h-40 bg-gray-100 py-4 px-10 text-center rounded shadow-xl flex flex-col gap-4'>
                <p className='font-semibold text-gray-600'>Creating Streamlined Safeguarding Processes with OneRen</p>
                <span className='text-green-600 font-semibold'>Readmore</span>
            </div>

            <div className='w-80 h-40 bg-gray-100 py-4 px-10 text-center rounded shadow-xl flex flex-col gap-4'>
                <p className='font-semibold text-gray-600'>What are your safeguarding responsibilities and how can you manage them?</p>
                <span className='text-green-600 font-semibold'>Readmore</span>
            </div>

            <div className='w-80 h-40 bg-gray-100 py-4 px-10 text-center rounded shadow-xl flex flex-col gap-4'>
                <p className='font-semibold text-gray-600'>Revamping the Membership Model with Triathlon Australia</p>
                <span className='text-green-600 font-semibold'>Readmore</span>
            </div>
        </div>
    </div>
  )
}

export default Services