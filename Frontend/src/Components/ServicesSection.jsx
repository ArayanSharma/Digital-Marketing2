import React, { useState, useEffect } from 'react'
import { FileText, Code, Smartphone, Palette, Zap, Search } from 'lucide-react'

const ServiceCard = ({ icon: Icon, title, description, services, delay }) => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, delay)
    return () => clearTimeout(timer)
  }, [delay])

  return (
    <div
      className={`bg-white rounded-lg shadow-lg border border-gray-200 p-8 transform transition-all duration-700 hover:shadow-2xl hover:scale-105 ${
        isVisible
          ? 'translate-y-0 opacity-100'
          : 'translate-y-10 opacity-0'
      }`}
    >
     
      <div className="relative mb-6 flex justify-center">
        <div className="absolute -top-2 -left-2 w-12 h-12 bg-yellow-200 rounded-full opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-cyan-200 rounded-full opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
        <div className="bg-gradient-to-br from-yellow-50 to-white border-2 border-yellow-200 p-4 rounded-full">
          <Icon size={40} className="text-yellow-500" strokeWidth={1.5} />
        </div>
      </div>

      
      <h3 className="text-2xl font-bold text-gray-900 text-center mb-4">
        {title}
      </h3>

     
      <p className="text-gray-600 text-center mb-6 leading-relaxed">
        {description}
      </p>

    
      <ul className="space-y-3">
        {services.map((service, index) => (
          <li
            key={index}
            className="flex items-start gap-3 text-gray-700 hover:text-yellow-500 transition-colors duration-300 group"
          >
            <span className="text-yellow-500 font-bold text-lg mt-0 group-hover:translate-x-1 transition-transform duration-300">
              →
            </span>
            <span className="leading-relaxed">{service}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

const ServicesSection = () => {
  const servicesData = [
    {
      icon: FileText,
      title: 'Website Designing',
      description:
        'Obtain our professional web designing services to create an impressive business website as a medium to interact with your customers and generate revenue for your business.',
      services: [
        'Static Website Designing',
        'Dynamic Website Designing',
        'Ecommerce Website Designing',
        'Business Website Design',
        'MLM Website Designing',
      ],
    },
    {
      icon: Code,
      title: 'Website Development',
      description:
        'Build a robust online presence of your brand with our flawless website development services using truly advanced technologies and innovative strategies to meet your business goals.',
      services: [
        'PHP Website Development',
        'Ecommerce Website Development',
        'Custom Website Development',
        'Payment Gateway Integration',
        'News Portal Development',
      ],
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description:
        'Facilitate an easy and quick customer shopping experience with a one-tap source. Reach out to us for top-notch mobile app development services for both iOS & Android.',
      services: [
        'Mobile App Development',
        'Android App Development',
        'iOS App Development',
        'Native App Development',
        'Hybrid App Development',
      ],
    },
    {
      icon: Palette,
      title: 'Graphic Designing',
      description:
        'Grasp the attention of your target audience towards your business by sharing outstanding graphics and content on diverse social media platforms.',
      services: [
        'Graphic Designing',
        'Logo Designing',
        'Social Media Post Design',
        'Business Explainer Video',
        'Brand Design Package',
      ],
    },
    {
      icon: Zap,
      title: 'Digital Marketing',
      description:
        'Enable your customers to know about your unique business or brand with the Best Digital Marketing Agency in India, including business promotion and advertising via campaigns.',
      services: [
        'Search Engine Optimization',
        'Google My Business Service',
        'Local SEO',
        'E-Commerce SEO',
        'Google Ads & Social Media Marketing',
      ],
    },
    {
      icon: Search,
      title: 'Google Promotion',
      description:
        'Validate the authenticity of your business by listing it on Google to facilitate easy interaction & connection with your target audience.',
      services: [
        'Google Business Page',
        'Google Map Listing',
        'Google Listing Promotion',
        'Google Listing Ads',
        'Local Business Optimization',
      ],
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
       
        <div className="text-center mb-16 animate-fade-in-down">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Top-Of-The-Line
            <span className="text-yellow-500"> Services</span>
          </h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mt-4"></div>
          <p className="text-gray-600 text-lg mt-6 max-w-2xl mx-auto">
            We provide comprehensive digital solutions to boost your business and establish a strong online presence.
          </p>
        </div>

       
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              services={service.services}
              delay={index * 100}
            />
          ))}
        </div>
      </div>

      
      <style>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-down {
          animation: fadeInDown 0.8s ease-out;
        }
      `}</style>
    </section>
  )
}

export default ServicesSection
