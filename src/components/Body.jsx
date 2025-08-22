

const Body = () => {
  return (
    <main>
      <section id='hero'>
        <div className='container flex flex-col-reverse mx-auto px-32 lg:mb-0 lg:flex-row'>
          {/* Content */}
          <div className='flex flex-col space-y-10 lg:mt-16 lg:w-1/2'>
            <h1 className='text-3xl font-semibold  text-center lg:text-6xl lg:text-left'>
              A Simple Bookmark Manager
            </h1>
            <p className='max-w-md mx-auto text-lg text-center text-gray-400 lg:text-2xl lg:text-left lg:mt-0 lg:mx-0'>
              A clean and simple interface to organize your favourite websites. Open a new browser tab and see your sites load instantly. Try it for free.
            </p>

            {/* Button Container */}
            <div className='flex items-center justify-center w-full space-x-4 lg:justify-start'>
              <a href="#" className='p-4 text-sm font-semibold text-white bg-blue-600 rounded shadow-md border-2 border-blue-600 md:text-base hover:bg-white hover:text-blue-400'>Get It on Chrome</a>
              <a href="#" className='p-4 text-sm font-semibold text-black bg-gray-300 rounded shadow-md border-2 border-gray-300 md:text-base hover:bg-white hover:text-gray-600'>Get It on Firefox</a>
            </div>
          </div>
          {/* Image */}
          <div className='relative mx-auto lg:mx-0 lg:mb-0 lg:w-1/2'>
            <div className='bg-hero'></div>
            <img src="./assets/illustration-hero.svg" alt="hero" className='relative z-10 lg:top-24 xl:top-0 overflow-x-visible' />
          </div>
        </div>
      </section>

      {/* Feature Heading */}
      <section>
        <div className="container mx-auto mt-16 px-6">
          <h2 className="mb-6 text-4xl font-semibold text-center">Features</h2>
          <p className="max-w-md mx-auto text-center text-gray-500">Our aim is to make it quick and easy for you to access your favourite websites. Your bookmarks sync between your devices so you can access them on the go.</p>
        </div>
      </section>

      {/* Features Tabs */}
      <section id="tabs">
        <div className="container relative mx-auto my-6 mb-32 mt-12 px-6">
          <div className="bg-tab"></div>

          {/* Tab Flex Container */}
          <div className="flex flex-col justify-center max-w-xl mx-auto mb-6 border-b md:space-x-10 md:flex-row">
            {/* Tab-1 */}
            <div className="flex justify-center text-center cursor-pointer text-gray-600 border-b md:border-b-0 hover:text-red-500 md:w-1/3 tab" data-target='panel-1'>
              <div className="py-5 border-b-4 border-red-400" data-target='panel-1'>
                Simple Bookmarking
              </div>
            </div>

            {/* Tab-2 */}
            <div className="flex justify-center text-center cursor-pointer text-gray-600 border-b md:border-b-0 hover:text-red-500 md:w-1/3 tab" data-target='panel-2'>
              <div className="py-5 border-b-4 border-red-400" data-target='panel-2'>
                Speedy Searching
              </div>
            </div>

            {/* Tab-3 */}
            <div className="flex justify-center text-center cursor-pointer text-gray-600 border-b md:border-b-0 hover:text-red-500 md:w-1/3 tab" data-target='panel-3'>
              <div className="py-5 border-b-4 border-red-400" data-target='panel-3'>
                Easy Sharing
              </div>
            </div>
          </div>

          {/* Tab Panels */}
          <div id="panel" className="container mx-auto">
            {/* Panel-1 */}
            <div className="flex flex-col py-5 md:flex-row md:space-x-7 panel panel-1">
              <div className="flex justify-center md:w-1/2">
                <img src="./assets/illustration-features-tab-1.svg" alt="tab-1 illustration" className="relative z-10" />
              </div>
              <div className="flex flex-col space-y-8 md:w-1/2">
                <h3 className="mt-32 text-3xl font-semibold text-center md:mt-0 md:text-left">
                  Bookmark in one click
                </h3>
                <p className="max-w-md text-center text-gray-500 md:text-left">
                  Organize your bookmarks however you like. Our simple drag-and-drop interface gives you complete control over how you manage your favourite sites.
                </p>
                <div className="mx-auto md:mx-0">
                  <a href="#" className="px-6 py-3 mt-4 font-semibold text-white rounded-lg md:inline-flex bg-blue-500 border-2 border-blue-500 hover:bg-white hover:text-blue-500">More Info</a>
                </div>
              </div>
            </div>

            {/* Panel-2 */}
            <div className=" flex-col hidden py-5 md:flex-row md:space-x-7 panel panel-2">
              <div className="flex justify-center md:w-1/2">
                <img src="./assets/illustration-features-tab-2.svg" alt="tab-2 illustration" className="relative z-10" />
              </div>
              <div className="flex flex-col space-y-8 md:w-1/2">
                <h3 className="mt-14 text-3xl font-semibold text-center md:mt-0 md:text-left">
                  Intelligent search
                </h3>
                <p className="max-w-md text-center text-gray-500 md:text-left">
                  Our powerful search feature will help you find saved sites in no time at all. No need to trawl through all of your bookmarks.
                </p>
                <div className="mx-auto md:mx-0">
                  <a href="#" className="px-6 py-3 mt-4 font-semibold text-white rounded-lg md:inline-flex bg-blue-500 border-2 border-blue-500 hover:bg-white hover:text-blue-500">More Info</a>
                </div>
              </div>
            </div>

            {/* Panel-3 */}
            <div className="flex-col hidden py-5 md:flex-row md:space-x-7 panel panel-3">
              <div className="flex justify-center md:w-1/2">
                <img src="./assets/illustration-features-tab-3.svg" alt="tab-3 illustration" className="relative z-10" />
              </div>
              <div className="flex flex-col space-y-8 md:w-1/2">
                <h3 className="mt-14 text-3xl font-semibold text-center md:mt-0 md:text-left">
                  Share your bookmarks
                </h3>
                <p className="max-w-md text-center text-gray-500 md:text-left">
                  Easily share your bookmarks and collections with others. Create a shareable link that you can send at the click of a button.
                </p>
                <div className="mx-auto md:mx-0">
                  <a href="#" className="px-6 py-3 mt-4 font-semibold text-white rounded-lg md:inline-flex bg-blue-500 border-2 border-blue-500 hover:bg-white hover:text-blue-500">More Info</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Download Heading */}
      <section id="download">
        <div className="container mx-auto px-6">
          <h2 className="mb-6 text-3xl font-semibold text-center md:text-4xl">
            Download the extension
          </h2>
          <p className="max-w-lg mx-auto text-center text-gray-500">
            We've got more browsers in the pipeline. Please do let us know if
            you've got a favourite you'd like us to prioritize.
          </p>
        </div>
      </section>

      {/* Download Boxes */}
      <section id='download-boxes' className="py-32">
        {/* Boxes Container */}
        <div className="relative flex flex-col items-center max-w-5xl mx-auto space-y-10 px-10 md:px-6 md:space-y-0 md:space-x-7 md:flex-row">
          {/* Box-1 */}
          <div className="flex flex-col w-full py-6 space-y-4 text-center rounded-lg shadow-lg md:w-1/3">
            {/* Image */}
            <div className="flex justify-center">
              <img src="./assets/logo-chrome.svg" alt="chrome" />
            </div>
            {/* Text */}
            <h5 className="pt-6 text-xl font-bold">Add to Chrome</h5>
            <p className="text-gray-400">Minimum Version 62</p>
            {/* Dots */}
            <div className="bg-dots bg-repeat-x px-6 pt-6 capitalize">
              <a href="#" className="block w-full py-3 text-white duration-200 border-2 rounded-lg bg-blue-500 hover:text-blue-500 hover:bg-white border-blue-500">Add & Install Extension</a>
            </div>
          </div>

          {/* Box-2 */}
          <div className="w-full md:w-1/3">
            <div className="flex flex-col w-full py-6 space-y-4 text-center rounded-lg shadow-lg md:mt-8">
              {/* Image */}
              <div className="flex justify-center">
                <img src="./assets/logo-firefox.svg" alt="firefox" />
              </div>
              {/* Text */}
              <h5 className="pt-6 text-xl font-bold">Add to Firefox</h5>
              <p className="text-gray-400">Minimum Version 55</p>
              {/* Dots */}
              <div className="bg-dots bg-repeat-x px-6 pt-6 capitalize">
                <a href="#" className="block w-full py-3 text-white duration-200 border-2 rounded-lg bg-blue-500 hover:text-blue-500 hover:bg-white border-blue-500">Add & Install Extension</a>
              </div>
            </div>
          </div>


          {/* Box-3 */}
          <div className="w-full md:w-1/3">
            <div className="flex flex-col w-full py-6 space-y-4 text-center rounded-lg shadow-lg md:mt-16">
              {/* Image */}
              <div className="flex justify-center">
                <img src="./assets/logo-opera.svg" alt="firefox" />
              </div>
              {/* Text */}
              <h5 className="pt-6 text-xl font-bold">Add to Opera</h5>
              <p className="text-gray-400">Minimum Version 46</p>
              {/* Dots */}
              <div className="bg-dots bg-repeat-x px-6 pt-6 capitalize">
                <a href="#" className="block w-full py-3 text-white duration-200 border-2 rounded-lg bg-blue-500 hover:text-blue-500 hover:bg-white border-blue-500">Add & Install Extension</a>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* FAQ Heading*/}
      <section id="faq">
        <div className="container mx-auto">
          <h2 className="mb-6 text-3xl font-semibold text-center md:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="max-w-lg px-6 mx-auto text-center text-gray-500">
            Here are some of our FAQs. If you have any other questions you'd like
            answered please feel free to email us.
          </p>
        </div>
      </section>


       {/* Newsletter Section  */}
      <section id="newsletter" className="bg-indigo-500">
         {/* Main Container  */}
        <div className="max-w-lg mx-auto py-24">
          <p className="mb-6 text-lg tracking-widest text-center text-white uppercase">
            35,000+ Already Joined
          </p>
          <h2 className="px-3 mb-6 text-3xl font-semibold text-center text-white md:text-4xl">
            Stay up-to-date with what we're doing
          </h2>
  
           {/* Form  */}
          <form className="flex flex-col items-start justify-center max-w-2xl mx-auto space-y-6 text-base px-6 md:flex-row md:space-y-0 md:space-x-4 md:px-0">
             {/* Input & Button Container  */}
            <div className="flex flex-col justify-between items-center mx-auto md:flex-row md:mx-0">
              <input type="text" className="flex-1 px-6 pt-3 pb-2 mb-4 rounded-lg border-1 border-white focus:outline-none md:mr-3 md:mb-0" placeholder="Enter your email address"/>
              <input type="submit" className="inline-flex px-6 py-3 font-semibold text-center text-white duration-200 transform rounded-lg cursor-pointer focus:outline-none bg-red-400 hover:opacity-90" value="Contact Us"/>
            </div>
          </form>
        </div>
      </section>
    </main>
  )
}

export default Body