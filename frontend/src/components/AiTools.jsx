import React from 'react'
import { AiToolsData} from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { useUser } from '@clerk/clerk-react'

const AiTools = () => {
    const navigate = useNavigate()
    const {user} = useUser()
  return (
    <div className='px-4 sm:px-20 xl:px-32 my-24'>
        <div className='text-center mb-12'>
            <h2 className='text-slate-700 text-[42px] font-semibold'> Powerful AI Tools</h2>
            <p className='text-gray-500 max-w-lg mx-auto'>
                Explore our suite of AI tools designed to enhance your content creation experience. From writing articles to generating images, we have everything you need to create amazing content effortlessly.
            </p>
        </div>

        <div className='flex flex-wrap justify-center mt-10'>
            {
                AiToolsData.map((tool, index) => (
                    <div key={index} className='max-w-xs m-4 p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer' onClick={() => user && navigate(tool.path)}>
                        <tool.Icon className='w-12 h-12 p-3 text-white rounded-xl' style={{background: `linear-gradient(to bottom, ${tool.bg.from}, ${tool.bg.to})`}}/>
                        <h3 className='mt-6 mb-3 text-lg font-semibold'>{tool.title}</h3>
                        <p className='text-gray-400 text-sm max-w-[95%]'>{tool.description}</p>

                    </div>
                ))
            }
            
        </div>
      
    </div>
  )
}

export default AiTools
