import React from 'react'

// Reusable banner. Props:
// - variant: 'dark' | 'blue'
// - title: string
// - btnText: string
// - titleItems?: string[] (only for blue variant)
const BannerOne = ({ variant = 'dark', title, btnText, titleItems = [] }) => {
  const isDark = variant === 'dark'

  return (
    <div className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 mb-10`}>
      <div
        className={`${
          isDark ? 'bg-[#031444]' : 'bg-[#5B7CFA]'
        } rounded-3xl text-white w-full py-10 sm:py-14 px-6 sm:px-10 lg:px-14 flex flex-col lg:flex-row items-center justify-between gap-8`}
      >
        <div className="flex-1 w-full">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
            {title}
          </h2>

          {!isDark && titleItems?.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-10 gap-y-4 mt-8 text-white/90 text-lg">
              {titleItems.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      fillRule="evenodd"
                      d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-2.59a.75.75 0 1 0-1.22-.88l-3.59 4.98-1.71-1.71a.75.75 0 1 0-1.06 1.06l2.25 2.25c.33.33.86.29 1.13-.09l4.2-5.61Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex-shrink-0">
          <button className={`rounded-2xl px-8 sm:px-10 py-4 text-lg font-semibold shadow-sm ${
            isDark ? 'bg-white text-[#253B80]' : 'bg-white text-[#253B80]'
          }`}>
            {btnText}
          </button>
        </div>
      </div>
    </div>
  )
}

export default BannerOne