import React from 'react'

const InTheNews = () => {
  const outlets = [
    { name: 'NBC', img: 'https://upload.wikimedia.org/wikipedia/commons/3/33/NBC_logo_2022_%28vertical%29.svg' },
    { name: 'FOX NEWS', img: 'https://upload.wikimedia.org/wikipedia/commons/6/67/Fox_News_Channel_logo.svg' },
    { name: 'CBS', img: 'https://upload.wikimedia.org/wikipedia/commons/1/1c/CBS_Corporation_logo.svg' },
    { name: 'USA TODAY', img: 'https://upload.wikimedia.org/wikipedia/commons/5/5d/USA_Today_2012_logo.svg' },
  ]

  return (
    <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16'>
      <div className='text-center'>
        <h2 className='text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-gray-900'>
          <span className='text-[#5B7CFA]'>Talrn</span> in the news
        </h2>
        <p className='text-gray-500 text-lg mt-4'>
          We are recognized as one of the leading
          <br className='hidden sm:block' />
          platforms for on-demand talent.
        </p>
      </div>

      <div className='mt-10 grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-10 place-items-center'>
        {outlets.map((o) => (
          <div key={o.name} className='w-full flex items-center justify-center'>
            <img
              src={o.img}
              alt={o.name}
              className='h-28 sm:h-32 md:h-36 object-contain'
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default InTheNews


