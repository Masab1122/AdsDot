import React from 'react'
import logo from '../assets/Logo (1).png'
import Group26 from '../assets/Group 26 (1).png'

function SignUp() {
    return (
        <div>
            <header className="bg-no-repeat bg-path-pattern bg-center bg-cover h-[10rem] w-full">
                <div className='w-[85%] mx-auto py-4 '>
                    <div className='max-sm:w-[50%]'><img src={logo} /></div>
                </div>
            </header>
            <main className='w-full flex justify-center relative mb-4'>
                <div className='w-[40%] max-sm:w-[90%] max-md:w-[70%] max-lg:w-[50%] text-center flex flex-col gap-4'>
                    <h1 className='font-bold text-[3rem] text-gray-800'>SignUp!</h1>
                    <p className='  text-gray-400 text-[16px]'>Please fill your detail to Continue</p>
                    <div>
                        <input className='bg-gray-100 w-full outline-none py-3 rounded-full pl-8 border' type='text' placeholder='Full Name ' />
                    </div>
                    <div>
                        <input className='bg-gray-100 w-full outline-none py-3 rounded-full pl-8 border' type='email' placeholder='Email or Phone ' />
                    </div>
                    <div>
                        <input className='bg-gray-100 w-full outline-none py-3 rounded-full px-8 border' type='password' placeholder='Password ' />
                    </div>
                    <div>
                        <input className='bg-gray-100 w-full outline-none py-3 rounded-full px-8 border' type='password' placeholder='Confirm Password ' />
                    </div>
                    <div className='text-right px-5'>
                        <p>Jioned us Before? <a className='text-red-500'>Login</a></p>
                        
                    </div>
                    <button className='bg-red-600 w-full text-white py-3 rounded-full'>Signup</button>
                    <div>
                        <p className=''>By Signing up, You're agree to our <span className='text-red-500'>Terms & Conditions</span></p>
                        <p className=''>and <span className='text-red-500'>Privacy Policy</span></p>
                    </div>

                </div>
                <div className='absolute bottom-0 right-0  w-[35%]'>
                    <img src={Group26} className='w-full' />
                </div>
            </main>
        </div>
    )
}

export default SignUp
