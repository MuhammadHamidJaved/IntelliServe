import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useClerk, UserButton, useUser } from '@clerk/clerk-react'

const Navbar = () => {
  const navigate = useNavigate()
    const handleLogoClick = () => {
        navigate('/')
    }

    const { user } = useUser()
    const { openSignIn } = useClerk()

  return (
    <div className='fixed z-5 w-full backdrop-blur-2xl flex justify-between items-center py-2 px-4 sm:px-20 xl:px-32 cursor-pointer'> 
      <img src={assets.logo} alt="Logo" className='w-32 sm:w-44' onClick={handleLogoClick} />

      {
        user ? (
          <UserButton
            userProfileMode="navigation"
            appearance={{
              elements: {
                userButtonAvatarBox: 'w-10 h-10',
                userButtonAvatar: 'w-10 h-10 rounded-full',
              },
            }}
          />
        ) : (
          <button className='bg-blue-500 text-white px-10 py-2.5 rounded-full flex items-center gap-2 hover:bg-blue-600 transition-colors duration-300' onClick={() => openSignIn()}>
            Get Started <ArrowRight className='w-4 h-4' />
          </button>
        )
      }

    </div>
  )
}

export default Navbar
