import React from 'react'

const ClientsBanner = () => {
  const marqueeRow1 = [
    { title: 'Keller Offers', desc: '12 month engagement', img: 'https://talrn.com/assets/img/logos/25.png' },
    { title: 'The Zebra', desc: '9 month engagement', img: 'https://talrn.com/assets/img/logos/12.png' },
    { title: 'Blinq', desc: '6 month engagement', img: 'https://talrn.com/assets/img/logos/4.png' },
    { title: 'Fasset', desc: 'Ongoing support', img: 'https://talrn.com/assets/img/logos/18.png' },
    { title: 'Awfis', desc: '12 month engagement', img: 'https://talrn.com/assets/img/logos/2.png' },
    { title: 'Sana Benefits', desc: '3 month engagement', img: 'https://talrn.com/assets/img/logos/21.png' },
    { title: 'Cashify', desc: '6 month engagement', img: 'https://talrn.com/assets/img/logos/6.png' },
    { title: 'Niyo', desc: '4 month engagement', img: 'https://talrn.com/assets/img/logos/17.png' },
  ]

  const marqueeRow2 = [
    { title: 'Creduce', desc: 'Ongoing support', img: 'https://talrn.com/assets/img/logos/7.png' },
    { title: 'Stack Identity', desc: '8 month engagement', img: 'https://talrn.com/assets/img/logos/22.png' },
    { title: 'Swire', desc: '5 month engagement', img: 'https://talrn.com/assets/img/logos/23.png' },
    { title: 'Remote', desc: '3 month engagement', img: 'https://talrn.com/assets/img/logos/19.png' },
    { title: 'Razorpay', desc: '12 month engagement', img: 'https://talrn.com/assets/img/logos/20.png' },
    { title: 'CoinDCX', desc: '9 month engagement', img: 'https://talrn.com/assets/img/logos/5.png' },
    { title: 'Saxo', desc: '6 month engagement', img: 'https://talrn.com/assets/img/logos/24.png' },
    { title: 'Finbox', desc: '4 month engagement', img: 'https://talrn.com/assets/img/logos/9.png' },
  ]


  return (
    <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-14'>
      <div className='text-center'>
        <h2 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight text-gray-900'>
          We’ve helped <span className='text-[#5B7CFA]'>250+</span> clients outsource their software
          <br />
          development
        </h2>
        <p className='text-gray-500 text-lg mt-4'>And just to name a few...</p>
      </div>

      {/* Marquee rows */}
      <div className='mt-10 space-y-6'>
        {/* Row 1: left to right */}
        <div className='marquee'>
          <div className='marquee__track'>
            {marqueeRow1.map((item, idx) => (
              <div key={`r1-${idx}`} className='marquee__item'>
                <div className='flex items-center gap-4 bg-white rounded-xl px-4 py-3 border border-gray-200'>
                  <img src={item.img} alt={item.title} />
                  <div className='leading-tight'>
                    <p className='text-gray-900 font-semibold text-sm'>{item.title}</p>
                    <p className='text-gray-500 text-xs'>{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
            {marqueeRow1.map((item, idx) => (
              <div key={`r1d-${idx}`} className='marquee__item'>
                <div className='flex items-center gap-4 bg-white rounded-xl px-4 py-3 border border-gray-200'>
                  <img src={item.img} alt={item.title} />
                  <div className='leading-tight'>
                    <p className='text-gray-900 font-semibold text-sm'>{item.title}</p>
                    <p className='text-gray-500 text-xs'>{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: right to left */}
        <div className='marquee marquee--reverse'>
          <div className='marquee__track'>
            {marqueeRow2.map((item, idx) => (
              <div key={`r2-${idx}`} className='marquee__item'>
                <div className='flex items-center gap-4 bg-white rounded-xl px-4 py-3 border border-gray-200'>
                  <img src={item.img} alt={item.title} />
                  <div className='leading-tight'>
                    <p className='text-gray-900 font-semibold text-sm'>{item.title}</p>
                    <p className='text-gray-500 text-xs'>{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
            {marqueeRow2.map((item, idx) => (
              <div key={`r2d-${idx}`} className='marquee__item'>
                <div className='flex items-center gap-4 bg-white rounded-xl px-4 py-3 border border-gray-200'>
                  <img src={item.img} alt={item.title} />
                  <div className='leading-tight'>
                    <p className='text-gray-900 font-semibold text-sm'>{item.title}</p>
                    <p className='text-gray-500 text-xs'>{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ClientsBanner



