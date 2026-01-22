import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { AiOutlineMenuFold } from "react-icons/ai";
import { MdMacroOff, MdOutlineClear } from "react-icons/md";


const Navbar = () => {

    const [menu, setMenu] = useState(false)
 
    return (
        <nav className='w-full h-auto bg-slate-200 relative'>
            <div className='container mx-auto flex justify-between items-center py-6 px-4'>
                <img src={assets.logo} alt="" />

                <ul className='hidden md:flex items-center gap-6'>
                    <li className='text-sm font-semibold text-gray-600'>Home</li>
                    <li className='text-sm font-semibold text-gray-600'>Services</li>
                    <li className='text-sm font-semibold text-gray-600'>Feature</li>
                    <li className='text-sm font-semibold text-gray-600'>Product</li>
                    <li className='text-sm font-semibold text-gray-600'>Testimonial</li>
                    <li className='text-sm font-semibold text-gray-600'>FAQ</li>
                </ul>

                <div className='hidden md:flex items-center justify-center'>
                    <button className='px-5 py-2.5 text-green-600 bg-white rounded cursor-pointer'>Login</button>
                    <button className='px-5 py-2.5 text-white bg-green-600 rounded cursor-pointer'>Sign up</button>
                </div>

                <div className='md:hidden overflow-hidden'>
                    <AiOutlineMenuFold className='text-2xl text-gray-600 font-bold' onClick={()=>setMenu(!menu)} />
                </div>

            </div>

                {/* -----menu mobile screen----- */}

                <div className={`md:hidden ${menu ? 'fixed w-60' : 'h-0 w-0'} top-0 bottom-0 right-0 bg-slate-200  transition-all overflow-hidden`}>
                    <div className='flex justify-end pr-5 pt-6'>
                        <MdOutlineClear className='text-2xl text-gray-600' onClick={()=>setMenu(!menu)} />
                    </div>
                    <ul className='flex flex-col items-center justify-center gap-6 '>
                        <li className='text-sm font-semibold text-gray-600'>Home</li>
                        <li className='text-sm font-semibold text-gray-600'>Services</li>
                        <li className='text-sm font-semibold text-gray-600'>Feature</li>
                        <li className='text-sm font-semibold text-gray-600'>Product</li>
                        <li className='text-sm font-semibold text-gray-600'>Testimonial</li>
                        <li className='text-sm font-semibold text-gray-600'>FAQ</li>
                    </ul>
                    <div className='md:hidden flex flex-col items-center justify-center gap-4 mt-4 mx-4'>
                    <button className='px-5 py-2.5 w-[80%]  text-green-600 bg-white rounded '>Login</button>
                    <button className='px-5 py-2.5 w-[80%]  text-white bg-green-600 rounded'>Sign up</button>
                </div>
                </div>

        </nav>
    )
}

export default Navbar