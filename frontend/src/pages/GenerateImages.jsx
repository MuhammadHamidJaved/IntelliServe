import React from 'react'
import { useState } from 'react'
import { Hash, Sparkles, Image } from 'lucide-react'
import { useAuth } from '@clerk/clerk-react'
import axios from 'axios'
import toast from 'react-hot-toast';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

function GenerateImages() {

  const ImageStyle = [ 'Realistic', 'Cartoon', 'Abstract', 'Surreal', 'Minimalist', 'Vintage' ]

  const [selectedStyle, setSelectedStyle] = useState(ImageStyle[0])
  const [input, setInput] = useState('')
  const [publish, setPublish] = useState(false)
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState('')

  const { getToken } = useAuth()

  const onSubmitHandler = async (e) => {
  e.preventDefault()
    if (input.trim() === '') {
      alert('Please enter a description for the image.')
      return
    }

    try {
      setLoading(true)
      const token = await getToken()
      const prompt = `Generate an image in the style of "${selectedStyle}" with the description "${input}"`
      const response = await axios.post('/api/ai/generate-image', { prompt, publish
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      if (response.data.success) {
        setContent(response.data.content)
      } else {
        toast.error(response.data.message || 'Failed to generate image')
      }
    } catch (error) {
      console.error('Error generating image:', error);
      
      // Extract the actual error message from the server response
      let errorMessage = 'Failed to generate image';
      
      if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      toast.error(errorMessage);
    } finally {
      setLoading(false)
    }
  }


  return (
    <div className='h-full overflow-y-scroll p-6 flex items-start flex-row flex-wrap gap-4 text-slate-800 dark:text-slate-200'>
      <form onSubmit={onSubmitHandler} className='flex-1 min-w-96 max-w-lg p-4 bg-white rounded-lg border border-gray-200 shadow-md dark:bg-gray-800 dark:border-gray-700'>
        <div className='flex items-center gap-3'>
          <Sparkles className='w-6 h-6 text-[#00AD25] mb-2' />
          <h1 className='text-2xl font-bold mb-4'>AI Image Generator</h1>
        </div>
        <p className='mt-6 text-sm font-medium'> Describe Your Image </p>
        <textarea
          onChange={(e) => setInput(e.target.value)}
          value={input}
          rows = '4'
          placeholder='Describe what you want to see in the image'
          required
          className='w-full p-2 mt-2 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white rounded-md' />
        <p className='mt-6 text-sm font-medium'> Style </p>
        <div className='mt-3 flex gap-3 flex-wrap sm:max-w-9/11'>
          {
            ImageStyle.map((item) => (
              <span onClick={ ()=> setSelectedStyle(item)} className={`text-xs px-4 py-1 border rounded-full cursor-pointer ${selectedStyle === item ? 'bg-green-50 text-green-700' : 'bg-white text-black'}`} key = {item}>
                {
                  item
                }
              </span>
            ))
          }
        </div>
        
        <div className='my-6 flex items-center gap-2'>
          <label className='relative inline-flex items-center cursor-pointer'>
            <input
              type='checkbox'
              checked={publish}
              onChange={() => setPublish(!publish)}
              className='form-checkbox h-5 w-5 text-blue-600' />
            <span className='ml-2 text-sm'>Publish Image</span>
          </label>
        </div>

        <button disabled={loading}
          className='w-full px-4 py-2 mt-4 text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 rounded-lg hover:from-green-500 hover:to-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 dark:from-green-500 dark:to-green-700'>
          {loading ? <span className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin'></span> : (
            <>
              <Image className='w-4 h-4 mr-2 inline-block' />
            </>
          )}
          Generate Image
        </button>   
      </form>

      <div className='flex-1 min-w-96 max-w-lg p-4 bg-white rounded-lg border border-gray-200 shadow-md dark:bg-gray-800 dark:border-gray-700 flex flex-col min-h-96'>
        <div className='flex items-center gap-3 mb-4'>
          <Image className='w-6 h-6 text-[#00AD25] mb-2' />
          <h1 className='text-xl font-semibold'>Generated Image</h1>
        </div>
        
        {!content ? (<div className='flex-1 flex justify-center items-center'> 
          <div className='text-sm flex flex-col items-center gap-5 text-gray-500 dark:text-gray-400'>
            <Image className='w-9 h-9 text-[#00AD25]' />
            <p className='text-center'>Your Image will appear here after you generate it.</p>
          </div>
        </div>) : (
          <div className='mt-3 h-full overflow-y-scroll text-sm test-slate-600'>
            <div>
              <img src={content} alt='Generated Image' className='w-full h-full' />
            </div>
          </div>
        )}

      </div>
      
    </div>
  )
}

export default GenerateImages
