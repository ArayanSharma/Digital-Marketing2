import React from 'react'

const Career = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Careers</h1>
        <p className="text-lg text-gray-700 mb-12 max-w-3xl">
          Join Digital Marketing King and be part of a creative and innovative team. We're always looking for talented individuals to help our clients achieve their marketing goals.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Digital Marketing Specialist</h3>
            <p className="text-gray-700 mb-4">
              We are looking for experienced digital marketing professionals to join our team.
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
              <li>5+ years of experience</li>
              <li>SEO and SEM expertise</li>
              <li>Strong analytical skills</li>
            </ul>
            <button className="bg-yellow-400 text-gray-900 font-bold px-6 py-2 rounded-lg hover:bg-yellow-500 transition">
              Apply Now
            </button>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Web Developer</h3>
            <p className="text-gray-700 mb-4">
              We need talented web developers to build amazing digital experiences.
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
              <li>Full-stack development</li>
              <li>React & Node.js expertise</li>
              <li>3+ years of experience</li>
            </ul>
            <button className="bg-yellow-400 text-gray-900 font-bold px-6 py-2 rounded-lg hover:bg-yellow-500 transition">
              Apply Now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Career
