import React from 'react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import { IoCall } from 'react-icons/io5';
import { MdOutlineMail } from 'react-icons/md';

const TopHeader = () => {
    return (
        <div className='bg-[#031F42] text-white font-medium text-sm'>
            <div className='flex items-center justify-between container mx-auto py-4 px-16'>
                {/* left */}
                <div className='flex items-center gap-4'>
                    <div className='flex items-center gap-2'>
                        <IoCall className='text-[#FFC221]' />
                        <p>(+880) 1912-300964</p>
                    </div>
                    {/* line */}
                    <div className='h-5 w-[1px] bg-gray-500'></div>

                    <div className='flex items-center gap-2'>
                        <MdOutlineMail className='text-[#FFC221]' />
                        <p>imranparvez2004@gmail.com</p>
                    </div>

                </div>
                {/* right */}
                <div className='flex items-center gap-4'>
                    <div  className='flex items-center gap-4'>
                        <button>Log in</button>
                        {/* line */}
                    <div className='h-5 w-[1px] bg-gray-500'></div>
                        <button>Register</button>
                    </div>
                    <div className='flex items-center gap-3'>
                        <FaXTwitter />
                        <FaFacebookF />
                        <FaInstagram />
                        <FaLinkedinIn />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopHeader;