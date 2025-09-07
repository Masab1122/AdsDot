import React from 'react';

function Footer() {
    return (
        <div className='bg-[#252933]'>
            <div className='px-6 md:px-[50px] lg:px-[100px] py-[4rem]'>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8'>
                    <div>
                        <h3 className='text-gray-50 font-medium'>Popular Categories</h3>
                        <ul className='flex flex-col gap-3 pt-4'>
                            <li className='list-none'><a href='' className='text-gray-50'>Cars</a></li>
                            <li className='list-none'><a href='' className='text-gray-50'>Flat For Rent</a></li>
                            <li className='list-none'><a href='' className='text-gray-50'>Mobile Phones</a></li>
                            <li className='list-none'><a href='' className='text-gray-50'>Jobs</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className='text-gray-50 font-medium'>Trending Categories</h3>
                        <ul className='flex flex-col gap-3 pt-4'>
                            <li className='list-none'><a href='' className='text-gray-50'>Bikes</a></li>
                            <li className='list-none'><a href='' className='text-gray-50'>Watches</a></li>
                            <li className='list-none'><a href='' className='text-gray-50'>Books</a></li>
                            <li className='list-none'><a href='' className='text-gray-50'>Dogs</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className='text-gray-50 font-medium'>About Us</h3>
                        <ul className='flex flex-col gap-3 pt-4'>
                            <li className=''><i className="fa-regular fa-circle text-red-700 text-[8px] pr-2"></i><a href='' className='text-gray-50'>About Us</a></li>
                            <li className=''><i className="fa-regular fa-circle text-red-700 text-[8px] pr-2"></i><a href='' className='text-gray-50'>Ads Blog</a></li>
                            <li className=''><i className="fa-regular fa-circle text-red-700 text-[8px] pr-2"></i><a href='' className='text-gray-50'>Contact Us</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className='text-gray-50 font-medium'>Ads Dot</h3>
                        <ul className='flex flex-col gap-3 pt-4'>
                            <li className='list-none'><i className="fa-regular fa-circle text-red-700 text-[8px] pr-2"></i><a href='' className='text-gray-50'>Help</a></li>
                            <li className='list-none'><i className="fa-regular fa-circle text-red-700 text-[8px] pr-2"></i><a href='' className='text-gray-50'>Sitemap</a></li>
                            <li className='list-none'><i className="fa-regular fa-circle text-red-700 text-[8px] pr-2"></i><a href='' className='text-gray-50'>Terms of Use</a></li>
                            <li className='list-none'><i className="fa-regular fa-circle text-red-700 text-[8px] pr-2"></i><a href='' className='text-gray-50'>Privacy Policy</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className='text-gray-50 font-medium'>Contact Us</h3>
                        <ul className='flex flex-col gap-3 pt-4'>
                            <li className='list-none text-white'><i className="fa-solid fa-phone text-red-700 pr-2"></i>+9213456789</li>
                            <li className='list-none text-white'><i className="fa-solid fa-globe text-red-700 pr-2"></i>name@gmail.com</li>
                            <li className='list-none text-white flex gap-4'>
                                <a href='' className='text-gray-50'><i className="fa-brands fa-facebook"></i></a>
                                <a href=''><i className="fa-brands fa-twitter"></i></a>
                                <a href=''><i className="fa-brands fa-instagram"></i></a>
                                <a href=''><i className="fa-brands fa-linkedin"></i></a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Footer;
