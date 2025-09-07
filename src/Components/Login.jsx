import React from 'react'
import logo from '../assets/Logo (1).png'
import path from '../assets/Path819.png'
import google from '../assets/google.png'
import facebook from '../assets/facebook.png'
import Group26 from '../assets/Group 26 (1).png'

function Login() {  
    return (
        <>
            <header className="bg-no-repeat bg-path-pattern bg-center bg-cover h-[10rem] w-full">
                <div className='w-[85%] mx-auto flex justify-between py-4 '>
                    <div className='max-sm:w-[50%]'><img src={logo} /></div>
                    <button className='bg-black text-white px-[2rem] rounded-full font-medium'>Skip</button>
                </div>
            </header>
            <main className='w-full flex justify-center relative mb-4'>
                <div className='w-[40%] max-sm:w-[90%] max-md:w-[70%] max-lg:w-[50%] text-center flex flex-col gap-4'>
                    <h1 className='font-bold text-[3rem] text-gray-800'>Welcome!</h1>
                    <p className='  text-gray-400 text-[16px]'>Ads.Dot is a trusted platform for buyers <br></br> and sellers</p>
                    <div>
                        <input className='bg-gray-100 w-full outline-none py-3 rounded-full pl-8 border' type='email' placeholder='Email or Phone ' />
                    </div>
                    <div>
                        <input className='bg-gray-100 w-full outline-none py-3 rounded-full px-8 border' type='password' placeholder='Password ' />
                    </div>
                    <div className='flex justify-between px-8'>
                        <div><a>Forget Password?</a></div>
                        <div><a>New to Ads Dot? <span><a className='text-red-600'>Register</a></span></a></div>
                    </div>
                    <button className='bg-red-600 w-full text-white py-3 rounded-full'>Login</button>
                    <div className='flex justify-center gap-3 my-2'>
                        <div><hr className='w-[150px] mt-4 bg-gray-600  ' /></div>
                        <div className='align-baseline py-1'>OR</div>
                        <div><hr className='w-[150px] mt-4 bg-gray-600' /></div>
                    </div>
                    <div className='flex justify-center gap-7 w-full'>
                        <button className='bg-pink-100 px-4 py-3 w-[45%]  rounded-full text-[14px] flex justify-center gap-2'> <div className='w-[10%]  '><img className='w-full object-cover h-full' src={google} /></div> <div>Continue with Google</div></button>
                        <button className='bg-pink-100 px-4 py-3 w-[50%] rounded-full text-[14px] flex justify-center gap-2'> <div className='w-[10%]'><img className='w-full object-cover h-full' src={facebook} /></div> <div className=''>Continue with Facebook</div></button>
                    </div>
                    <div>
                        <p className=''>By continuing, you are accepting</p>
                        <p className=''>Ads Dot <span className='text-red-600'>Terms of use</span> and <span className='text-red-600'>Privacy Policy</span></p>
                    </div>

                </div>
                <div className='absolute bottom-0 right-0  w-[35%]'>
                    <img src={Group26} className='w-full' />
                </div>
            </main>
        </>
    )
}

export default Login
