import React from 'react'
import { useState } from 'react'
import { Hash, Sparkles } from 'lucide-react'
import { useAuth } from '@clerk/clerk-react'
import toast from 'react-hot-toast';
import Markdown from 'react-markdown';
import axios from 'axios'

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const BlogTitles = () => {

  const BlogCategories = [ 'General', 'Technology', 'Health', 'Lifestyle', 'Travel', 'Food', 'Education', 'Finance', 'Entertainment' ]

  const [selectedCategory, setSelectedCategory] = useState(BlogCategories[0])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState('')

  const { getToken } = useAuth()

  const onSubmitHandler = async (e) => {
  e.preventDefault()
    if (input.trim() === '') {
      alert('Please enter a topic for the article.')
      return
    }

    try {
      setLoading(true)
      const token = await getToken()
      const prompt = `Generate blog titles for the category "${selectedCategory}" with the keyword "${input}"`
      const response = await axios.post('/api/ai/generate-blog-title', { prompt
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      if (response.data.success) {
        setContent(response.data.content)
      } else {
        toast.error(response.data.message || 'Failed to generate titles')
      }
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to generate titles')
    } finally {
      setLoading(false)
    }
  }

  return (
     <div className='h-full overflow-y-scroll p-6 flex items-start flex-row flex-wrap gap-4 text-slate-800 dark:text-slate-200'>
      <form onSubmit={onSubmitHandler} className='flex-1 min-w-96 max-w-lg p-4 bg-white rounded-lg border border-gray-200 shadow-md dark:bg-gray-800 dark:border-gray-700'>
        <div className='flex items-center gap-3'>
          <Sparkles className='w-6 h-6 text-blue-500 mb-2' />
          <h1 className='text-2xl font-bold mb-4'>AI Title Generator</h1>
        </div>
        <p className='mt-6 text-sm font-medium'> Keyword </p>
        <input
          onChange={(e) => setInput(e.target.value)}
          value={input}
          type='text'
          placeholder='Enter the topic of your article'
          required
          className='w-full p-2 mt-2 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white rounded-md' />
        <p className='mt-6 text-sm font-medium'> Category </p>
        <div className='mt-3 flex gap-3 flex-wrap sm:max-w-9/11'>
          {
            BlogCategories.map((item) => (
              <span onClick={ ()=> setSelectedCategory(item)} className={`text-xs px-4 py-1 border rounded-full cursor-pointer ${selectedCategory === item ? 'bg-purple-50 text-purple-700' : 'bg-white text-black'}`} key = {item}>
                {
                  item
                }
              </span>
            ))
          }
        </div>
        <br />
        <button  disabled={loading}
          className='w-full px-4 py-2 mt-4 text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed'>
          {loading ? (
              <div className="flex items-center justify-center">
                <div className='w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2'></div>
                Generating...
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <Hash className='w-4 h-4 mr-2' />
                Generate Title
              </div>
            )}
        </button>   
      </form>

      <div className='flex-1 min-w-96 max-w-lg p-4 bg-white rounded-lg border border-gray-200 shadow-md dark:bg-gray-800 dark:border-gray-700 flex flex-col min-h-96'>
        <div className='flex items-center gap-3 mb-4'>
          <Hash className='w-6 h-6 text-[#8E37EB] mb-2' />
          <h1 className='text-xl font-semibold'>Generated Titles</h1>
        </div>

        { !content ? (<div className='flex-1 flex justify-center items-center'> 
          <div className='text-sm flex flex-col items-center gap-5 text-gray-500 dark:text-gray-400'>
            <Hash className='w-9 h-9' />
            <p className='text-center'>Your titles will appear here after you generate them.</p>
          </div>
        </div>) : (
          <div className='mt-3 h-full overflow-y-scroll text-sm test-slate-600'>            
              <div className='reset-tw'>
                  <Markdown>{content}</Markdown>
              </div>
          </div>
        )} 

      </div>
      
    </div>
  )
}

export default BlogTitles
