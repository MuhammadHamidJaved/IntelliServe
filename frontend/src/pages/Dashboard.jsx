import React, { useState, useEffect } from 'react'
import { Protect, useUser, useAuth } from '@clerk/clerk-react'
import { Gem, Sparkles } from 'lucide-react'
import CreationItem from '../components/CreationItem'
import axios from 'axios'
import toast from 'react-hot-toast'

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

function Dashboard() {

  const [creations, setCreations] = useState([])
  const [loading, setLoading] = useState(true)
  const { user } = useUser()
  const { getToken } = useAuth()

  const getDashboardData = async () => {
    if (!user) return;
    
    try {
      setLoading(true)
      const token = await getToken()
      
      const response = await axios.get('/api/user/get-user-creations', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      if (response.data.success) {
        setCreations(response.data.creations)
      } else {
        toast.error(response.data.message || 'Failed to fetch creations')
      }
    } catch (error) {
      console.error('Error fetching creations:', error);
      toast.error('Failed to fetch your creations')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user) {
      getDashboardData()
    }
  }, [user])

  return (
    <div className='h-full overflow-y-scroll p-6'>
      <div className='flex justify-start gap-4 flex-wrap'>
        <div className='flex justify-between items-center w-72 p-4 px-6 bg-white rounded-lg shadow-md border border-gray-200'>
          <div className='text-slate-600'>
            <p className='text-sm font-medium'> 
              Total Creations
            </p>
            <h2 className='text-2xl font-semibold'>
              {loading ? (
                <div className='w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin'></div>
              ) : (
                creations.length
              )}
            </h2>
          </div>
          <div className='flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg'>
            <Sparkles className='w-8 h-8 text-blue-500' />
          </div>
        </div>

        <div className='flex justify-between items-center w-72 p-4 px-6 bg-white rounded-lg shadow-md border border-gray-200'>
          <div className='text-slate-600'>
            <p className='text-sm font-medium'> 
              Articles Written
            </p>
            <h2 className='text-2xl font-semibold'>
              {loading ? (
                <div className='w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full animate-spin'></div>
              ) : (
                creations.filter(item => item.type === 'article').length
              )}
            </h2>
          </div>
          <div className='flex items-center justify-center w-10 h-10 bg-green-100 rounded-lg'>
            <Sparkles className='w-8 h-8 text-green-500' />
          </div>
        </div>

        <div className='flex justify-between items-center w-72 p-4 px-6 bg-white rounded-lg shadow-md border border-gray-200'>
          <div className='text-slate-600'>
            <p className='text-sm font-medium'> 
              Images Generated
            </p>
            <h2 className='text-2xl font-semibold'>
              {loading ? (
                <div className='w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin'></div>
              ) : (
                creations.filter(item => item.type === 'image').length
              )}
            </h2>
          </div>
          <div className='flex items-center justify-center w-10 h-10 bg-purple-100 rounded-lg'>
            <Sparkles className='w-8 h-8 text-purple-500' />
          </div>
        </div>

        <div className='flex justify-between items-center w-72 p-4 px-6 bg-white rounded-lg shadow-md border border-gray-200'>
          <div className='text-slate-600'>
            <p className='text-sm font-medium'> 
              Active Plan
            </p>
            <h2 className='text-2xl font-semibold'>
              <Protect plan='premium' fallback='Free'>
                Premium
              </Protect>
            </h2>
          </div>
          <div className='flex items-center justify-center w-10 h-10 bg-yellow-100 rounded-lg'>
            <Gem className='w-8 h-8 text-yellow-500' />
          </div>
        </div>

      </div>
      <div className='space-y-3 mt-6'>
        <h1 className='mt-6 mb-4 text-xl font-semibold text-slate-700'>Your Recent Creations</h1>
        {loading ? (
          <div className='flex justify-center items-center py-8'>
            <div className='w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin'></div>
            <span className='ml-2 text-slate-600'>Loading your creations...</span>
          </div>
        ) : creations.length > 0 ? (
          creations.map((item) => <CreationItem key={item.id} item={item} />)
        ) : (
          <div className='text-center py-8 text-slate-500'>
            <Sparkles className='w-12 h-12 mx-auto mb-4 text-slate-300' />
            <p className='text-lg font-medium'>No creations yet</p>
            <p className='text-sm'>Start creating amazing content with our AI tools!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
