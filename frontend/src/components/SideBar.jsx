import React from 'react'
import { useUser, useClerk, Protect } from '@clerk/clerk-react'
import { House, SquarePen, Hash, Image, Eraser, Scissors, FileText, Users, LogOut } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navItems = [
    { to: '/ai', label: 'Dashboard', Icon: House },
    { to: '/ai/write-article', label: 'Write Article', Icon: SquarePen },
    { to: '/ai/blog-title', label: 'Blog Titles', Icon: Hash },
    { to: '/ai/generate-images', label: 'Generate Images', Icon: Image },
    { to: '/ai/remove-background', label: 'Remove Background', Icon: Eraser },
    { to: '/ai/remove-object', label: 'Remove Object', Icon: Scissors },
    { to: '/ai/review-resume', label: 'Review Resume', Icon: FileText },
    { to: '/ai/community', label: 'Community', Icon: Users },
    ]

const SideBar = ({ sidebarOpen, setSidebarOpen }) => {

    const { user } = useUser()
    const {signOut, openUserProfile} = useClerk()
return (
    <div className={`w-60 bg-white border-r border-gray-200 flex flex-col justify-between items-center max-sm:absolute top-14 bottom-0 ${sidebarOpen ? 'translate-x-0' : 'max-sm:-translate-x-full'} transition-all duration-300 ease-in-out`}>
            <div className="my-7 w-full">
                    <img
                            src={user?.imageUrl || '/default-avatar.png'}
                            alt="User Avatar"
                            className="w-14 h-14 rounded-full mx-auto cursor-pointer"
                            onClick={() => openUserProfile()}
                    />
                    <h2 className="text-center text-lg font-semibold mt-2">{user?.fullName || 'Guest'}</h2>

                    <div>
                            {navItems.map((item) => (
                                    <NavLink
                                            key={item.to}
                                            to={item.to}
                                            end={item.to === '/ai'}
                                            className={({ isActive }) =>
                                                    `px-3.5 py-2.5 flex items-center gap-3 rounded ${isActive ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white' : ''}`
                                            }
                                            onClick={() => setSidebarOpen(false)}
                                    >
                                            {({ isActive }) => (
                                                    <>  
                                                            <item.Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-600'}`} />
                                                            <span className={`text-sm font-medium ${isActive ? 'text-white' : 'text-gray-700'}`}>{item.label}</span>
                                                    </>
                                            )}
                                    </NavLink>
                            ))}
                    </div>
            </div>

            <div className='w-full border-t border-gray-200 p-4 px-7 flex items-center justify-between'>
                    <div className='flex items-center gap-2 cursor-pointer' onClick={() => openUserProfile()}>
                            <img
                                    src={user?.imageUrl || '/default-avatar.png'}
                                    alt="User Avatar"
                                    className="w-8 h-8 rounded-full"
                            />
                            <div className="flex flex-col">
                                    <h1 className="text-sm font-medium text-gray-700">{user?.fullName || 'Guest'}</h1>
                                    <p className='text-xs text-gray-500'>
                                            <Protect plan='premium' fallback='Free'>
                                                    Premium
                                            </Protect>
                                            Plan
                                    </p>
                            </div>
                    </div>

                    <LogOut onClick={() => signOut()} className='w-4.5 text-gray-600 hover:text-gray-900 transition cursor-pointer' />

            </div>
    </div>
)
}

export default SideBar
