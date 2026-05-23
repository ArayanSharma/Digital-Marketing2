import React from 'react'

const Services = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Our Services</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-yellow-500 mb-4">Website Design</h3>
            <p className="text-gray-700">Professional website design services tailored to your business needs.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-yellow-500 mb-4">SEO Optimization</h3>
            <p className="text-gray-700">Boost your online visibility with our expert SEO services.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-yellow-500 mb-4">Digital Marketing</h3>
            <p className="text-gray-700">Comprehensive digital marketing strategies for maximum ROI.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Services
