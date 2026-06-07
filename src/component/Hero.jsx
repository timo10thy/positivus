import React from 'react'

const Hero = () => {
  return (
    <div className="flex justify-between items-center px-10 py-16">
      
      <div className="flex flex-col gap-6 max-w-lg">
        <h1 className="text-5xl font-semibold leading-tight">
          Navigating the digital <br /> landscape for success
        </h1>
        <p className="text-gray-600 text-base leading-relaxed">
          Our digital marketing agency helps businesses grow and succeed online 
          through a range of services including SEO, PPC, social media marketing, 
          and content creation.
        </p>
        <button className="bg-black text-white px-8 py-4 rounded-full w-fit hover:bg-gray-800 transition-colors">
          Book a consultation
        </button>
      </div>

      <div className="w-1/2 flex justify-end">
        <img src="/Illustration.png" alt="Digital marketing illustration" className="w-full max-w-md" />
      </div>

    </div>
  )
}

export default Hero