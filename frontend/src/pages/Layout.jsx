import React, { useState } from 'react'
import { Outlet,useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { Menu, X } from 'lucide-react'
import SideBar from '../components/SideBar'
import { useUser, SignIn } from '@clerk/clerk-react'

function Layout() {
  const [sidebarOpen, setSidebarOpen] = React.useState(false)
  const navigate = useNavigate()
  const { user } = useUser()

  return user ? (
    <div className="flex flex-col items-start justify-start h-screen">
      <nav className="flex items-center w-full px-4 py-2">
        <img
          src={assets.logo}
          alt="Logo"
          onClick={() => navigate('/')}
          className="h-8 w-auto sm:h-10 sm:w-32 md:h-12 md:w-40 transition-all cursor-pointer"
          style={{ objectFit: 'contain' }}
        />
        <div className="ml-auto">
          {sidebarOpen ? (
            <X onClick={() => setSidebarOpen(false)} className="w-6 h-6 text-gray-600 sm:hidden" />
          ) : (
            <Menu onClick={() => setSidebarOpen(true)} className="w-6 h-6 text-gray-600 sm:hidden" />
          )}
        </div>
      </nav>

      <div className='flex flex-1 w-full h-[calc(100vh-64px)]'>
        <SideBar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <div className='flex-1 bg-[#f8f9fa] p-4 overflow-y-auto'>
          <Outlet />
        </div>
      </div>

    </div>
  ) :
  (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <SignIn />
    </div>
  )
}

export default Layout
