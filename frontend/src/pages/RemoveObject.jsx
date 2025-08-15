import React from 'react'
import { useState } from 'react'
import { Sparkles, Eraser, Scissors } from 'lucide-react'
import { useAuth } from '@clerk/clerk-react'
import axios from 'axios'
import toast from 'react-hot-toast';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

function RemoveObject() {

  const [imageFile, setImageFile] = useState(null)
  const [objectDescription, setObjectDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState('')
  
  const { getToken } = useAuth()

  const onSubmitHandler = async (e) => {
  e.preventDefault()
  if (!imageFile) {
      alert('Please upload an image to remove the object.')
      return
    }

    if (!objectDescription.trim()) {
      alert('Please describe the object you want to remove.')
      return
    }

    try {
      setLoading(true)
      const token = await getToken()

      const formData = new FormData();
      formData.append('image', imageFile);
      formData.append('object', objectDescription);

      console.log('Uploading file:', imageFile);
      console.log('Object to remove:', objectDescription);

      const response = await axios.post('/api/ai/remove-image-object', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`
        }
      })

      console.log('Response:', response.data);

      if (response.data.success) {
        setContent(response.data.content)
        toast.success('Object removed successfully!')
      } else {
        toast.error(response.data.error || response.data.message || 'Failed to remove Object')
      }
    } catch (error) {
      console.error('Error removing Object:', error);

      let errorMessage = 'Failed to remove Object';

      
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
          <Sparkles className='w-6 h-6 text-[#4A7AFF] mb-2' />
          <h1 className='text-2xl font-bold mb-4'>AI Object Remover</h1>
        </div>
        <p className='mt-6 text-sm font-medium'> Uplaod Image </p>
        <input 
          onChange={(e) => setImageFile(e.target.files[0])}
          type='file'
          accept='image/*'
          required
          className='w-full p-2 mt-2 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white rounded-md text-gray-600' />

        <p className='mt-6 text-sm font-medium'> Describe Your Object to remove </p>
        <textarea
          onChange={(e) => setObjectDescription(e.target.value)}
          value={objectDescription}
          rows = '4'
          placeholder='Describe what you want to remove from the image'
          required
          className='w-full p-2 mt-2 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white rounded-md' />
        
        <button disabled = {loading}
          className='w-full px-4 py-2 mt-4 text-white bg-gradient-to-r from-[#417DF6] to-[#8E37EB] rounded-lg hover:from-green-500 hover:to-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 dark:from-green-500 dark:to-green-700'>
            {
              loading ? <span><div className="flex items-center justify-center">
                <div className='w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2'></div>
                Generating...
              </div></span> : <Scissors className='w-4 h-4 mr-2 inline-block' />
            }
          Remover Object
        </button>   
      </form>

      <div className='flex-1 min-w-96 max-w-lg p-4 bg-white rounded-lg border border-gray-200 shadow-md dark:bg-gray-800 dark:border-gray-700 flex flex-col min-h-96'>
        <div className='flex items-center gap-3 mb-4'>
          <Scissors className='w-6 h-6 text-[#4A7AFF] mb-2' />
          <h1 className='text-xl font-semibold'>Processed Image</h1>
        </div>

       {
        !content ? ( <div className='flex-1 flex justify-center items-center'> 
          <div className='text-sm flex flex-col items-center gap-5 text-gray-500 dark:text-gray-400'>
            <Scissors className='w-9 h-9' />
            <p className='text-center'>Your Image will appear here after processing.</p>
          </div>
        </div>) : (<div className='flex-1 flex justify-center items-center'>
          <img src={content} alt='Processed' className='max-w-full max-h-full object-contain' />
        </div>)
       }

      </div>
      
    </div>
  )
}

export default RemoveObject
