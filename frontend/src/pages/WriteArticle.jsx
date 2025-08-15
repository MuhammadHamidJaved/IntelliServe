import React, {useState} from 'react'
import { Edit, Sparkles } from 'lucide-react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react'
import toast from 'react-hot-toast';
import Markdown from 'react-markdown';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

function WriteArticle() {

  const articleLength = [ {length:800, text: 'Short(500-800 words)'},
    {length:1200, text: 'Medium(800-1200 words)'},
    {length:1600, text: 'Long(1200+ words)'}
  ]

  const [selectedlength, setSelectedLength] = useState(articleLength[0])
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
    if (selectedlength.length <= 0) {
      alert('Please select an article length.')
      return
    }
    try{
      setLoading(true)
      const prompt = `Write an article about ${input} in ${selectedlength.length} words.`
      const token = await getToken()
      const response = await axios.post('/api/ai/generate-article', { prompt, length: selectedlength.length }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      
      if (response.data.success) {
        setContent(response.data.content)
      }
      else {
        toast.error(response.data.message || 'Failed to generate article')
      }

    }
    catch (error) {
      toast.error(error.response?.data?.error || 'Failed to generate article')
    }
    finally {
      setLoading(false)
    }
  }

  return (
    <div className='h-full overflow-y-scroll p-6 flex items-start flex-row flex-wrap gap-4 text-slate-800 dark:text-slate-200'>
      <form onSubmit={onSubmitHandler} className='flex-1 min-w-96 max-w-lg p-4 bg-white rounded-lg border border-gray-200 shadow-md dark:bg-gray-800 dark:border-gray-700'>
        <div className='flex items-center gap-3'>
          <Sparkles className='w-6 h-6 text-blue-500 mb-2' />
          <h1 className='text-2xl font-bold mb-4'>Write a New Article</h1>
        </div>
        <p className='mt-6 text-sm font-medium'> Article Topic </p>
        <input
          onChange={(e) => setInput(e.target.value)}
          value={input}
          type='text'
          placeholder='Enter the topic of your article'
          required
          className='w-full p-2 mt-2 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white rounded-md' />
        <p className='mt-6 text-sm font-medium'> Article Length </p>
        <div className='mt-3 flex gap-3 flex-wrap sm:max-w-9/11'>
          {
            articleLength.map((item, index) => (
              <span onClick={ ()=> setSelectedLength(item)} className={`text-xs px-4 py-1 border rounded-full cursor-pointer ${selectedlength.text === item.text ? 'bg-blue-500 text-white' : 'bg-white text-black'}`} key = {index}>
                {
                  item.text
                }
              </span>
            ))
          }
        </div>
        <br />
        <button
            disabled={loading} className='w-full flex justify-center items-center gap-2 bg-gradient-to-r from-[#C341F6] to-[#8E37EB] text-white px-4 py-2 mt-6 text-sm rounded-lg cursor-pointer'>
            {loading ? (
              <span className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin'></span>
            ) : (
              <Edit className='w-5' />
            )}
            Generate title
        </button>   
      </form>

      <div className='flex-1 min-w-96 max-w-lg p-4 bg-white rounded-lg border border-gray-200 shadow-md dark:bg-gray-800 dark:border-gray-700 flex flex-col min-h-96 max-h-[600px]'>
        <div className='flex items-center gap-3 mb-4'>
          <Edit className='w-6 h-6 text-blue-500 mb-2' />
          <h1 className='text-xl font-semibold'>Generated Article</h1>
        </div>
        {!content ? (<div className='flex-1 flex justify-center items-center'> 
          <div className='text-sm flex flex-col items-center gap-5 text-gray-500 dark:text-gray-400'>
            <Edit className='w-12 h-12' />
            <p className='text-center'>Your article will appear here after you generate it.</p>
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

export default WriteArticle
