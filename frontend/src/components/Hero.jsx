import React from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'

const Hero = () => {
    const navigate = useNavigate()
  return (
    <div className='px-4 sm:px-20 xl:px-32 relative inline-flex flex-col w-full justify-center bg-[url(/gradientBackground.png)] bg-cover bg-no-repeat min-h-screen'>

        <div className='text-center flex flex-col items-center justify-center h-full mb-6'>
            <h1 className='text-black text-3xl sm:text-5xl md:text-6xl 2xl:text-7xl font-semibold mx-auto leading-[1.2'>
                Create Amazing content <br/> with <span className='text-blue-500'>AI Bot</span>
            </h1>
            <p className='mt-4 max-w-xs sm:max-w-lg 2xl:max-w-xl m-auto max-sm:text-xs text-gray-600'>
                Your AI-powered assistant for content creation, image generation, and more. 
            </p>
        </div>

        <div className='flex flex-wrap justify-center gap-4 text-sm max-sm:text-xs'>
            <button onClick={ () => navigate('/ai')} className='bg-blue-500 text-white px-10 py-2.5 rounded-full flex items-center gap-2 hover:bg-blue-600 transition-colors duration-300'>
                Start Creating Now
            </button>

            <button className='ml-4 bg-gray-200 text-gray-800 px-10 py-2.5 rounded-full flex items-center gap-2 hover:bg-gray-300 transition-colors duration-300'>
                Watch Demo
            </button>
        </div>

        <div className='flex items-center gap-4 mt-8 mx-auto text-gray-500'>
            <img src= {assets.user_group} alt="Gradient Bottom" className='h-8' /> Trusted by 10k+ users
        </div>

    </div>
  )
}

export default Hero
