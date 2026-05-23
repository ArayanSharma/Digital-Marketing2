import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import {
  Autoplay,
  Pagination,
} from 'swiper/modules'

import '../Style/Awards.css'

import 'swiper/css'
import 'swiper/css/pagination'

import c1 from '../assets/c1.webp'
import c2 from '../assets/c2.webp'
import c3 from '../assets/c3.webp'
import c4 from '../assets/c4.webp'

const AwardsSection = () => {

  const certificates = [
    {
      image: c1,
      title: 'Google Partner',
    },

    {
      image: c2,
      title: 'Digital Excellence',
    },

    {
      image: c3,
      title: 'SEO Achievement',
    },

    {
      image: c4,
      title: 'Marketing Award',
    },
  ]

  return (
    <section className="awards-section">

      {/* Background Glow */}
      <div className="awards-glow awards-glow-left"></div>
      <div className="awards-glow awards-glow-right"></div>

      <div className="awards-container">

        {/* Heading */}
        <div className="awards-heading">

        

          <h2>
            Awards &  Certificates
          </h2>

        </div>

        {/* Swiper */}
        <Swiper
          modules={[
            Autoplay,
            Pagination,
          ]}

          loop={true}

          speed={3000}

          allowTouchMove={false}

          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}

          pagination={{
            clickable: true,
          }}

          spaceBetween={30}

          breakpoints={{
            320: {
              slidesPerView: 1,
            },

            768: {
              slidesPerView: 2,
            },

            1024: {
              slidesPerView: 4,
            },
          }}

          className="awards-swiper"
        >

          {certificates.map((item, index) => (

            <SwiperSlide key={index}>

              <div className="award-card">

                {/* Animated Border */}
                <div className="award-border"></div>


                {/* Shine Effect */}
                <div className="card-shine"></div>

                {/* Image */}
                <div className="award-image-wrap">

                  <img
                    src={item.image}
                    alt={item.title}
                    className="award-image"
                  />

                </div>

                

              </div>

            </SwiperSlide>

          ))}

        </Swiper>

      </div>

    </section>
  )
}

export default AwardsSection