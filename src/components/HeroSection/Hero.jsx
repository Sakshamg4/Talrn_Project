import React from 'react'
import ProfileList from '../ProfileCards/ProfileCard'
import { Link } from 'react-router-dom'

const Hero = () => {
    return (
        <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
            <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-12 pt-10 md:pt-14'>
                <div className='w-full md:w-1/2'>
                    <div className='space-y-4'>
                        <h1 className='text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-gray-900'>
                            Find & Hire iOS Developers with Ease
                        </h1>
                        <h3 className='text-lg sm:text-xl text-gray-600'>
                            Bring the right talent to your team effortlessly with Talrn
                        </h3>
                        <p className='text-base sm:text-lg text-gray-600 max-w-2xl'>
                            Hire pre-vetted remote iOS developers with strong technical & communication skills within 48 hours.
                        </p>
                    </div>

                    <div className='mt-8'>
                        <div className='flex w-full max-w-xl items-center rounded-full border border-gray-200 bg-white shadow-sm p-1.5 gap-2'>
                            <input
                                type='email'
                                placeholder='Your work email'
                                className='flex-1 rounded-full px-5 py-3 text-gray-800 placeholder:text-gray-400 outline-none'
                            />
                            <button className='rounded-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 font-medium whitespace-nowrap'>
                                Hire iOS Dev
                            </button>
                        </div>
                        <p className='text-sm text-gray-600 mt-4'>
                            Looking for remote iOS dev jobs <Link to={'/join'} className='text-blue-600 font-medium'>Apply here</Link>
                        </p>
                    </div>
                </div>

                <div className='w-full md:w-1/2'>
                    <ProfileList />
                </div>
            </div>

            <div className='mt-12 md:mt-16'>
                <p className='text-center text-lg text-gray-700'>
                    Explore 411+ iOS developers from 70+ countries, delivering 2503+ projects.
                </p>
                <p className='text-center text-lg text-gray-700 mt-2'>
                    Discover 102+ industry expert in Ecommerce, Health and Fitness & more with, 326+ technology specialists in Swift, ObjectiveC & more
                </p>
            </div>
        </div>
    )
}

export default Hero