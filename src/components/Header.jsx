import React from 'react'

const Header = () => {
    return (
        <nav className='container relative mx-auto p-6'>
            {/* Flex Container for Nav bar */}
            <div className='flex items-center justify-between space-x-20 my-6'>
                {/* Logo */}
                <div className='z-30'>
                    <img src="./assets/logo-bookmark.svg" alt="logo" />
                </div>
                {/* Desktop Menu */}
                <div className='hidden items-center space-x-10 uppercase text-gray-400 md:flex'>
                    <a href="#download" className='tracking-widest hover:text-red-600'>Features</a>
                    <a href="#faq" className='tracking-widest hover:text-red-600'>Download</a>
                    <a href="#" className='tracking-widest hover:text-red-600'>FAQ</a>
                    <button className='px-8 py-2 text-white bg-red-500 rounded-lg border-2 border-red-500 shadow-md hover:text-red-600 hover:bg-white'>LOGIN</button>
                </div>

                {/* Hamburger Button */}
                <button className="z-30 flex flex-col justify-between w-8 h-6 md:hidden focus:outline-none">
                    <span className="block w-8 h-0.5 bg-black"></span>
                    <span className="block w-8 h-0.5 bg-black"></span>
                    <span className="block w-8 h-0.5 bg-black"></span>
                </button>
            </div>
            {/* Mobile Menu */}
            <div className="fixed inset-0 z-20 hidden flex-col items-center self-end w-full h-full min-h-screen px-6 py-1 pt-24 pb-4 tracking-widest text-white uppercase divide-y divide-gray-500 opacity-90 bg-veryDarkBlue">
                <div className="w-full py-3 text-center">
                    <a href="#features" className="block hover:text-softRed">Features</a>
                </div>
                <div className="w-full py-3 text-center">
                    <a href="#download" className="block hover:text-softRed">Download</a>
                </div>
                <div className="w-full py-3 text-center">
                    <a href="#faq" className="block hover:text-softRed">FAQ</a>
                </div>
                <div className="w-full py-3 text-center">
                    <a href="#" className="block hover:text-softRed">Login</a>
                </div>
            </div>
        </nav>
    )
}

export default Header