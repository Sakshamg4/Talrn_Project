import React from 'react'

const Section = () => {

    const industryItems = [
        'Healthcare',
        'Automotive',
        'Banking',
        'Capital Markets',
        'Travel',
        'Digital Commerce',
    ]

    return (
        <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-14'>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center'>
                {/* Left copy */}
                <div className='space-y-6'>
                    <h2 className='text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-gray-900'>
                        Scale your team with Talrn's
                        <br />
                        immediately available resources
                    </h2>
                    <p className='text-lg text-gray-600 max-w-2xl'>
                        Find pre-vetted iOS developers that have previously worked in the same industry instantly.
                    </p>
                    <p className='text-xl font-medium text-gray-800'>What is your industry?</p>

                    <div className='flex flex-wrap gap-4 pt-2'>
                        {industryItems.map((item) => (
                            <span
                                key={item}
                                className='px-5 py-2.5 rounded-full border border-[#cfd6ff] text-[#5b6bde] bg-[#f5f7ff] text-base font-semibold'
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Right image grid */}
                <div className='w-full'>
                    <img
                        src='https://talrn.com/assets/img/team.webp'
                        alt='Talrn team grid'
                        className='w-full rounded-xl shadow-sm'
                    />
                </div>
            </div>
        </div>
    )
}

export default Section