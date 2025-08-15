import React from 'react'
import { PricingTable } from '@clerk/clerk-react'

const Pricing = () => {
  return (
    <div className='max-w-2xl mx-auto z-20 my-30'>
        <div className='text-center mb-10'>
            <h1 className='text-4xl font-bold mb-4'>Pricing Plans</h1>
            <p className='mx-auto text-lg text-gray-600'>Choose the plan that fits your needs</p>
        </div>

        <div className='mt-14 max-sm:mx-8'>
            <PricingTable />
        </div>
    </div>
  )
}

export default Pricing
