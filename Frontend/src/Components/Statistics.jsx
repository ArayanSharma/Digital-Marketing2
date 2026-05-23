import React, { useState, useEffect } from 'react'
import {
  Users,
  Briefcase,
  Flag,
  Award,
} from 'lucide-react'

const CounterItem = ({
  icon: Icon,
  title,
  target,
  suffix = '+',
  duration = 2000,
}) => {

  const [count, setCount] = useState(0)

  useEffect(() => {

    let startValue = 0

    const increment =
      target / (duration / 16)

    const timer = setInterval(() => {

      startValue += increment

      if (startValue >= target) {

        setCount(target)
        clearInterval(timer)

      } else {

        setCount(Math.floor(startValue))
      }

    }, 16)

    return () => clearInterval(timer)

  }, [target, duration])

  return (
    <div className="group text-center relative">

     
      <div className="
        absolute
        inset-0
        bg-yellow-400/0
        blur-3xl
        transition-all
        duration-500
       
      "></div>

     
      <div className="
        relative
        flex
        justify-center
        mb-5
      ">

        <div className="
          w-24
          h-24
          rounded-full
        
          border-4
          border-yellow-400
          flex
          items-center
          justify-center
          text-yellow-500
          shadow-[0_15px_40px_rgba(250,204,21,0.25)]
          transition-all
          duration-500
          group-hover:scale-110
          group-hover:-translate-y-2
        ">

          <Icon size={42} />

        </div>

      </div>

    
      <h3 className="
        text-5xl
        md:text-6xl
        font-black
        text-gray-900
        mb-3
      ">
        <span className="text-yellow-400">
          {count}
        </span>
        <span className="text-yellow-400">
          {suffix}
        </span>
      </h3>

     
      <div className="
        w-16
        h-1
       
        mx-auto
        rounded-full
        mb-4
        transition-all
        duration-500
        group-hover:w-24
      "></div>

    
      <p className="
        text-lg
        md:text-xl
        font-semibold
        text-gray-700
      ">
        {title}
      </p>

    </div>
  )
}

const Statistics = () => {

  const statsData = [
    {
      icon: Users,
      title: 'Active Clients',
      target: 488,
      suffix: '+',
    },

    {
      icon: Briefcase,
      title: 'Projects Done',
      target: 1059,
      suffix: '+',
    },

    {
      icon: Flag,
      title: 'Success Rate',
      target: 99,
      suffix: '%',
    },

    {
      icon: Award,
      title: 'Awards',
      target: 90,
      suffix: '+',
    },
  ]

  return (
    <section className="
      relative
      overflow-hidden
      bg-[#f9fafb]
      py-20
      md:py-28
    ">

     

      

      <div className="
        relative
        z-10
        container
        mx-auto
        px-6
      ">

        

       
        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-4
          gap-14
        ">

          {statsData.map((stat, index) => (

            <CounterItem
              key={index}
              icon={stat.icon}
              title={stat.title}
              target={stat.target}
              suffix={stat.suffix}
            />

          ))}

        </div>

      </div>

    </section>
  )
}

export default Statistics