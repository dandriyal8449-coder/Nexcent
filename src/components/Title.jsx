import React from 'react'

const Title = ({title, text}) => {
  return (
    <div className='cotainer mx-auto text-center px-2 pt-2 md:pt-5'>
        <h2 className='text-2xl md:text-3xl font-semibold max-w-110 mx-auto text-gray-700'>{title}</h2>
        <p className='text-gray-500 pt-2 max-w-150 mx-auto'>{text}</p>
    </div>
  )
}

export default Title