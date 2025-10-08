import React from 'react';
import { IoSearchSharp } from 'react-icons/io5';
import { Link } from 'react-router';

const MainHeader = () => {
    return (
        <div className='shadow-xl'>
            <div className='flex items-center justify-between container mx-auto py-4 px-16'>
                {/* logo */}
                <div className='flex gap-8 items-center'>
                    <img className='w-40' src="https://edumall-4437.kxcdn.com/main/wp-content/themes/edumall/assets/images/logo/dark-logo.png" alt="" />
                    <div className='h-10 w-[1px] bg-gray-300'></div>
                </div>
                {/* Search */}
                <div className='flex '>
                    <input type="text" className='w-90 h-15 bg-gray-100 placeholder:px-5'  placeholder='Search...' />
                    <div className='px-4  bg-gray-100 cursor-pointer'>
                        <IoSearchSharp className='h-15 text-2xl text-blue-800' />
                    </div>
                </div>
                {/* Menu */}
                <div>
                    <div className='flex font-semibold gap-6'>
                        <Link to='/'>Home</Link>
                        <Link to='/course'>Course</Link>
                        <Link to='/blog'>Blog</Link>
                        <Link to='/pages'>Pages</Link>
                        <Link to='/features'>Features</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MainHeader;