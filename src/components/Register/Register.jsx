import React, { useState } from 'react'

const Input = ({ label, type = 'text', placeholder, value, onChange, required = false, rightAddOn }) => {
  return (
    <div className="w-full">
      <input
        aria-label={label}
        type={type}
        placeholder={`${placeholder}${required ? ' *' : ''}`}
        value={value}
        onChange={onChange}
        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-800 placeholder:text-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      {rightAddOn && (
        <div className="pointer-events-none -mt-9 mr-4 flex justify-end text-gray-500">
          <span className="bg-transparent px-2">{rightAddOn}</span>
        </div>
      )}
    </div>
  )
}

const Register = () => {
  const [mode, setMode] = useState('organisation')
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    jobTitle: '',
    organization: '',
    website: '',
    email: '',
    phone: '',
    city: '',
    regNumber: '',
    referral: '',
  })

  const handleChange = (key) => (e) => setForm((s) => ({ ...s, [key]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    // Minimal client-side required fields check
    const requiredKeys = ['firstName', 'lastName', 'email']
    const hasEmpty = requiredKeys.some((k) => !form[k].trim())
    if (hasEmpty) {
      alert('Please fill the required fields marked with *')
      return
    }
    // Send email via backend
    fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: form.email,
        subject: 'Welcome to Talrn',
        text: `Hi ${form.firstName}, thanks for registering as ${mode}.`,
        html: `<p>Hi <strong>${form.firstName}</strong>, thanks for registering as ${mode}.</p>`
      })
    }).then(async (r) => {
      if (!r.ok) throw new Error('Request failed')
      return r.json()
    }).then(() => {
      alert('Email sent!')
    }).catch(() => {
      alert('Could not send email. Check server logs and SMTP env.')
    })
  }

  return (

    
    
    <div className="min-h-screen bg-[#F7FAFF]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="pt-10">
          <h1 className="text-center text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-900">
            Create your Talrn Account
          </h1>
          <p className="mt-4 text-center text-gray-600 max-w-2xl mx-auto">
            Talrn is an exclusive network of the world’s top talent. We provide access to top companies and resources that can help accelerate your growth.
          </p>
        </div>

        {/* Toggle */}
        <div className="mt-6 flex justify-center gap-8 text-gray-800">
          <button
            className={`flex items-center gap-2 ${mode === 'organisation' ? 'text-blue-600' : 'text-gray-700'}`}
            onClick={() => setMode('organisation')}
          >
            <span className={`h-4 w-4 rounded-full border ${mode === 'organisation' ? 'bg-blue-600 border-blue-600' : 'border-gray-400'}`} />
            Organisation
          </button>
          <button
            className={`flex items-center gap-2 ${mode === 'individual' ? 'text-blue-600' : 'text-gray-700'}`}
            onClick={() => setMode('individual')}
          >
            <span className={`h-4 w-4 rounded-full border ${mode === 'individual' ? 'bg-blue-600 border-blue-600' : 'border-gray-400'}`} />
            Individual
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-8 bg-white/70 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input required label="First Name" placeholder="First Name" value={form.firstName} onChange={handleChange('firstName')} />
            <Input required label="Last Name" placeholder="Last Name" value={form.lastName} onChange={handleChange('lastName')} />
            <Input label="Job title" placeholder="Job title" value={form.jobTitle} onChange={handleChange('jobTitle')} />
            <Input label="Organization" placeholder="Organization" value={form.organization} onChange={handleChange('organization')} />
            <Input label="Website" placeholder="Website" value={form.website} onChange={handleChange('website')} />
            <Input required label="Work email" type="email" placeholder="Work email" value={form.email} onChange={handleChange('email')} rightAddOn="@website.com" />
            <Input label="Phone number" placeholder="Phone number" value={form.phone} onChange={handleChange('phone')} />
            <Input label="City" placeholder="City" value={form.city} onChange={handleChange('city')} />
            {mode === 'organisation' && (
              <Input label="Corporate Registration Number" placeholder="Corporate Registration Number" value={form.regNumber} onChange={handleChange('regNumber')} />
            )}
            <Input label="Referral code" placeholder="Referral code" value={form.referral} onChange={handleChange('referral')} />
          </div>

          <div className="mt-8 flex justify-center">
            <button type="submit" className="rounded-full bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 font-semibold">
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Register


