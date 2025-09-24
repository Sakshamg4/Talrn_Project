import React from 'react'

const BannerTwo = ({ data }) => {
  const hasFeatureCards = Array.isArray(data?.itemList) && data.itemList.length > 0
  const hasPlans = Array.isArray(data?.plans) && data.plans.length > 0

  return (
    <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-14'>
      {/* Section 1: Dark banner with three blue cards */}
      {hasFeatureCards && (
      <div className='relative rounded-3xl overflow-hidden bg-black'>
        <img
          src='https://images.unsplash.com/photo-1660291145148-f412b7acc3c2?q=80&w=1920&auto=format&fit=crop'
          alt='iPhone background'
          className='absolute inset-0 w-full h-full object-cover opacity-30'
        />
        <div className='relative px-6 sm:px-10 lg:px-14 py-12 sm:py-16'>
          <h2 className='text-white text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight max-w-3xl'>
            {data?.mainTitle || (
              <>Talrn is the world’s largest network of<br />top iOS talent.</>
            )}
          </h2>
          <p className='text-white/80 text-lg mt-6 max-w-3xl'>
            {data?.desc || 'Save 70% on staff costs, while driving innovation & growth. Guaranteed.'}
          </p>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-5 mt-8'>
            {data.itemList.map((card) => (
              <div key={card.title} className='bg-[#5B7CFA] text-white rounded-xl p-6 sm:p-6 flex flex-col justify-between'>
                <div>
                  <h3 className='text-xl font-semibold'>{card.title}</h3>
                  <p className='mt-4 text-white/90 text-base leading-relaxed'>{card.itemDesc || card.desc}</p>
                </div>
                <div className='mt-8 flex justify-end'>
                  <button className='w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-lg'>
                    {card.cta}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      )}
      {/* Section 2: Managed services with three plan cards */}
      {hasPlans && (
      <div className='relative rounded-3xl overflow-hidden bg-black mt-10'>
        <img
          src='https://images.unsplash.com/photo-1553909489-cd47e0907980?q=80&w=1920&auto=format&fit=crop'
          alt='background blur'
          className='absolute inset-0 w-full h-full object-cover opacity-30'
        />
        <div className='relative px-6 sm:px-10 lg:px-14 py-12 sm:py-16'>
          <h3 className='text-white text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight max-w-3xl'>
            {data?.mainTitle || (
              <>Experience Talrn's managed<br />services.</>
            )}
          </h3>
          <p className='text-white/80 text-lg mt-6 max-w-4xl'>
            {data?.desc ||
              "Full-scale resource augmentation with a dedicated success manager to manage your team’s performance. Book a free call with our team."}
          </p>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-5 mt-8'>
            {data.plans.map((plan) => (
              <div key={plan.title} className='bg-[#5B7CFA] text-white rounded-xl p-6 sm:p-6 flex flex-col'>
                <h4 className='text-xl font-semibold'>{plan.title}</h4>
                <div className='mt-6'>
                  {plan.price ? (
                    <p className='text-3xl font-bold'>
                      {plan.price} {plan.unit && <span className='text-xl font-semibold'>{plan.unit}</span>}
                    </p>
                  ) : (
                    <p className='text-lg font-semibold'>{plan.desc}</p>
                  )}
                </div>
                <div className='mt-8'>
                  <button className='bg-white text-gray-900 rounded-full px-5 py-2.5 font-semibold text-sm'>
                    {plan.cta}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      )}
    </div>
  )
}

export default BannerTwo