import React, { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import '../Style/HeroBanner.css'

import img1 from '../assets/slider1.webp'
import img2 from '../assets/banner2.webp'

import arrow1 from '../assets/pattern_arrow1.webp'
import arrow2 from '../assets/pattern_arrow2.webp'
import arrow3 from '../assets/pattern_arrow3.webp'

const banners = [
  {
    id: 1,
    title: 'Rank Your Website On 1st Page of Google Search',
    description:
      "If your ultimate business goal is to generate numerous leads quickly, you've come to the right place. Digital Marketing King is a leading and trusted digital marketing agency delivering real business growth worldwide.",
    image: img1,
  },

  {
    id: 2,
    title: 'Rated As Number #1 Digital Marketing Agency',
    description:
      'We are a certified and experienced Digital Marketing Agency helping businesses scale with modern marketing strategies, web solutions, SEO, branding, and performance marketing.',
    image: img2,
  },
]

const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)
  }

  return (
    <>
      <section className="hero-banner">

        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={`hero-slide ${
              index === currentSlide ? 'active' : ''
            }`}
          >

          
            <div className="hero-glow"></div>

            
            <img
              src={arrow1}
              alt="pattern"
              className="pattern pattern-left"
            />

            <img
              src={arrow2}
              alt="pattern"
              className="pattern pattern-top"
            />

            <img
              src={arrow3}
              alt="pattern"
              className="pattern pattern-right"
            />

            <div className="hero-content">

             
              <div className="hero-text">

               

              

                <h1 className="hero-title">
                  {banner.title}
                </h1>

                <p className="hero-description">
                  {banner.description}
                </p>

                <div className="hero-actions">

                  <button className="hero-btn">
                    LEARN MORE
                  </button>

                  

                </div>

              </div>

             
              <div className="hero-image-wrap">

               

                <img
                  src={banner.image}
                  alt={banner.title}
                  className="hero-image"
                />

                

              </div>

            </div>
          </div>
        ))}

       

        <button
          onClick={prevSlide}
          className="hero-nav hero-nav-left"
        >
          <ChevronLeft size={30} />
        </button>

        <button
          onClick={nextSlide}
          className="hero-nav hero-nav-right"
        >
          <ChevronRight size={30} />
        </button>

        {/* DOTS */}

        <div className="hero-dots">

          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`hero-dot ${
                index === currentSlide ? 'active' : ''
              }`}
            />
          ))}

        </div>

      </section>

     

      <section className="hero-bottom">

        <div className="hero-bottom-left">

          <h2 className="hero-bottom-title">
            Boost Your Business With Digital Marketing King.
          </h2>

        </div>

        <div className="hero-divider"></div>

        <div className="hero-bottom-right">

          <p className="hero-bottom-text">
            Digital Marketing King provides advanced marketing solutions,
            branding, SEO, social media management, web development,
            app development and business growth strategies.

            <br />
            <br />

            We focus on delivering high-quality digital services with
            innovation, creativity and modern technology.

            <br />
            <br />

            Our mission is to help businesses achieve online success
            and long-term growth.
          </p>

        </div>

      </section>
    </>
  )
}

export default HeroBanner