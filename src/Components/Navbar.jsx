import React from 'react'
import logo from '../assets/Logo (1).png'

function Navbar() {
    return (
        <header className='bg-gray-200 py-5'>
            <div className='w-[85%] mx-auto flex items-center justify-between  bg-gray-200  gap-3 '>
                <div className='w-[20%] pb-3'>
                    <img src={logo} className='w-full' />
                </div>
                <div className='flex gap-2 w-full'>
                    <div className='w-[40%] relative'>
                        <i class="fa-solid fa-location-dot absolute left-0 top-3 px-3"></i>
                        <input type='text' className='outline-none bg-transparent w-[100%] border-gray-300 text-[14px] border rounded-full px-6 py-2' placeholder='City Name or Zip code ' />
                        <i class="fa-solid fa-chevron-down absolute  right-0 top-3 px-2 text-gray-500"></i>
                    </div>
                    <div className='flex gap-4 text-gray-700    '>
                        <div className='flex gap-2 items-center cursor-pointer'>
                            <div className=''>
                                <i class="fa-solid fa-bell"></i>
                            </div>
                            <p className='text-[14px]'>NOTIFICATIONS</p>
                        </div>
                        <div className='flex gap-2 items-center cursor-pointer'>
                            <div className=''>
                                <i class="fa-solid fa-message"></i>
                            </div>
                            <p className='text-[14px]'>CHATS</p>
                        </div>
                        <div className='flex gap-2 items-center cursor-pointer'>
                            <div className=''>
                                <i class="fa-solid fa-heart"></i>
                            </div>
                            <p className='text-[14px]'>FAVORITES</p>
                        </div>
                        <div className='flex gap-2 items-center cursor-pointer'>
                            <div className=''>
                                <i class="fa-solid fa-burger"></i>
                            </div>
                            <p className='text-[14px]'>MY ADS</p>
                        </div>
                    </div>
                </div>
                <div>
                    <div className='bg-red-600 flex gap-2 items-center text-white px-5 py-2 rounded-full'>
                        <div><i class="fa-solid fa-plus"></i></div>
                        <div className='text-[18px]'>Sell</div>
                    </div>
                </div>
            </div>
            <div className='flex justify-center gap-4 text-gray-700 '>
                <select className='bg-gray-200 outline-none cursor-pointer'>
                    <option>All Categories</option>
                    <option>Mobile</option>
                    <option>Phones</option>
                    <option>Vehicle</option>
                </select>
                <div className='cursor-pointer'>
                    <p>Mobile Phones</p>
                </div>
                <div className='cursor-pointer'>
                    <p>Cars</p>
                </div>
                <div className='cursor-pointer'>
                    <p>Houses</p>
                </div>
                <div className='cursor-pointer'>
                    <p>Tablets</p>
                </div>
                <div className='cursor-pointer'>
                    <p>Land & Plot</p>
                </div>

            </div>
        </header>
    )
}

export default Navbar;
