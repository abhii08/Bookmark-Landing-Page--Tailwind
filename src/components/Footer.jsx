import React from 'react'

const Footer = () => {
  return (
    // Footer
    <footer className='py-16 bg-blue-950'>
      {/* Footer Flex Container */}
      <div className='container flex flex-col items-center justify-between mx-auto space-y-16 px-6 md:flex-row md:space-y-0'>
        {/* Logo Container */}
        <div className='flex flex-col items-center justify-between space-y-8 text-lg font-light md:flex-row md:space-y-0 md:space-x-14 text-gray-500'>
          <img src="./assets/logo-bookmark-footer.svg" alt="footer-logo" className='mb-1'/>
          <a href="#features" className='uppercase hover:text-red-500'>Features</a>
          <a href="#download" className='uppercase hover:text-red-500'>Download</a>
          <a href="#features" className='uppercase hover:text-red-500'>FAQ</a>
        </div>

        {/* Social Container */}
        <div className='flex space-x-10'>
          <a href="#">
            <img src="./assets/icon-facebook.svg" alt="" className='h-6 ficon'/>
          </a>
          <a href="#">
            <img src="./assets/icon-twitter.svg" alt="" className='h-6 ficon'/>
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer