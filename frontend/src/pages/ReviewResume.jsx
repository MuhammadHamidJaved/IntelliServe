import React from 'react'
import { useState } from 'react'
import { Sparkles, FileText } from 'lucide-react'
import { useAuth } from '@clerk/clerk-react'
import axios from 'axios'
import toast from 'react-hot-toast';
import Markdown from 'react-markdown';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

function ReviewResume() {

  const [resumeFile, setResumeFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState('')

  const { getToken } = useAuth()

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    
    if (!resumeFile) {
      alert('Please upload a PDF resume file.')
      return
    }

    // Check file type
    if (resumeFile.type !== 'application/pdf') {
      alert('Please upload a PDF file only.')
      return
    }

    // Check file size (5MB limit)
    if (resumeFile.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB.')
      return
    }

    try {
      setLoading(true)
      const token = await getToken()
      
      const formData = new FormData();
      formData.append('resume', resumeFile);

      console.log('Uploading resume file:', resumeFile);

      const response = await axios.post('/api/ai/review-resume', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`
        }
      })

      console.log('Response:', response.data);

      if (response.data.success) {
        setContent(response.data.content)
        toast.success('Resume analyzed successfully!')
      } else {
        toast.error(response.data.error || response.data.message || 'Failed to analyze resume')
      }
    } catch (error) {
      console.error('Error analyzing resume:', error);
      
      let errorMessage = 'Failed to analyze resume';
      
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
          <Sparkles className='w-6 h-6 text-[#00DA83] mb-2' />
          <h1 className='text-2xl font-bold mb-4'>AI Resume Reviewer</h1>
        </div>
        <p className='mt-6 text-sm font-medium'> Upload Resume </p>
        <input 
          onChange={(e) => setResumeFile(e.target.files[0])}
          type='file'
          accept='application/pdf,.pdf'
          required
          className='w-full p-2 mt-2 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white rounded-md text-gray-600' />
        
        {resumeFile && (
          <div className='mb-4 p-2 bg-green-50 border border-green-200 rounded-md'>
            <p className='text-sm text-green-700'>
              <strong>Selected:</strong> {resumeFile.name} ({(resumeFile.size / 1024 / 1024).toFixed(2)} MB)
            </p>
          </div>
        )}
        
        <p className='mt-2 text-xs text-gray-500'> 
          • Supports PDF only<br/>
          • Maximum file size: 5MB<br/>
          • Get detailed feedback on your resume
        </p>
        <br />

        <button 
          disabled={loading}
          className='w-full px-4 py-2 mt-4 text-white bg-gradient-to-r from-[#00DA83] to-[#009BB3] rounded-lg hover:from-green-500 hover:to-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 dark:from-green-500 dark:to-green-700 disabled:opacity-50 disabled:cursor-not-allowed'>
          {loading ? (
            <div className="flex items-center justify-center">
              <div className='w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2'></div>
              Analyzing...
            </div>
          ) : (
            <div className="flex items-center justify-center">
              <FileText className='w-4 h-4 mr-2' />
              Review Resume
            </div>
          )}
        </button>   
      </form>

      <div className='flex-1 min-w-96 max-w-lg p-4 bg-white rounded-lg border border-gray-200 shadow-md dark:bg-gray-800 dark:border-gray-700 flex flex-col min-h-96 max-h-[600px]'>
        <div className='flex items-center gap-3 mb-4'>
          <FileText className='w-6 h-6 text-[#00DA83] mb-2' />
          <h1 className='text-xl font-semibold'>Analysis Result</h1>
        </div>
        
        {!content ? (
          <div className='flex-1 flex justify-center items-center'> 
            <div className='text-sm flex flex-col items-center gap-5 text-gray-500 dark:text-gray-400'>
              <FileText className='w-9 h-9 text-[#00DA83]' />
              <p className='text-center'>Upload your resume to get detailed feedback and suggestions for improvement.</p>
            </div>
          </div>
        ) : (
          <div className='flex-1 overflow-y-auto text-sm text-slate-600'>
            <div className='reset-tw'>
              <Markdown>{content}</Markdown>
            </div>
          </div>
        )}

      </div>
      
    </div>
  )
}

export default ReviewResume
