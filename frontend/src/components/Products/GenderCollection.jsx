import React from 'react'
import menCollection from '../../assets/mens-collection.webp'
import womenCollection from '../../assets/womens-collection.webp'
import { Link } from 'react-router-dom'

const GenderCollection = () => {
  return (
 <section className=' py-6 md:py-16 px-4 lg:px-0'>
    <div className='container mx-auto flex flex-col md:flex-row gap-5 md:gap-8'>
        {/* Womens Collection */}
        <div className='relative flex-1'>
            <img src={womenCollection} alt="womenCollection" className='w-full h-[300px] sm:h-[400px] md:h-[600px] object-cover' />
            <div className='absolute bottom-5 md:bottom-8 md:left-8 left-5 bg-white bg-opacity-90 p-2 md:p-4'>
              <h2 className='text-sm md:text-2xl font-bold text-gray-900 mb-1 md:mb-3'>Women's Collections</h2>
              <Link className='text-gray-900 underline' to="/collections/all?gender=Women">Shop Now</Link>
            </div>
        </div>

        <div className='relative flex-1'>
            <img src={menCollection} alt="menCollection" className='w-full h-[300px] sm:h-[400px] md:h-[600px] object-cover' />
            <div className='absolute bottom-5 md:bottom-8 left-5 md:left-8 bg-white bg-opacity-90 p-2 md:p-4'>
              <h2 className='text-sm md:text-2xl font-bold text-gray-900 mb-3'>Men's Collections</h2>
              <Link className='text-gray-900 underline' to="/collections/all?gender=Men">Shop Now</Link>
            </div>
        </div>
    </div>
 </section>
  )
}

export default GenderCollection
