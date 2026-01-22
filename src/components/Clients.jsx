import React from 'react'
import { clients } from '../assets/assets'
import Title from './Title'

const Clients = () => {
  return (
    <div className='container mx-auto px-2 flex flex-col items-center justify-center my-4'>
        <Title title="Our Clients" text="We have been working with some Fortune 500+ clients" />
        <div className='w-full flex items-center justify-between gap-4 flex-wrap pt-5 '>  
          {
            clients.map((item, index) =>(
              <div key={index} className='p-5'>
                <img src={item.image} alt="" />
              </div>
            )
            )
          }
        </div>
    </div>
  )
}

export default Clients