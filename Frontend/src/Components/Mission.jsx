import React, { useState, useEffect } from "react";
import missionImg from "../assets/mission.webp";

const missionData = [
  {
    title: "Our Mission",
    text: "Digital Marketing King always opts for the latest tools and advanced techniques to deliver clients the best results. On the other hand, our professional digital marketers and web developers thoroughly analyse the requirements and prepare an outline to show clients any changes if required by their end. We are the Best Digital Marketing Agency In India who aim to succeed in our niche by making our clients excel in their businesses. By saving our client’s maximum cost and time, we ensure complete transparency during the project and open discussion to serve value.",
  },
  {
    title: "Our Vision",
    text: "We all know the importance of flexibility in today’s time, so we persistently strive for software development up-gradation along with innovative digital marketing & promotional approaches. We, the Best Digital Marketing Agency In India, closely understand all possible concerns of our clients and, thus, attempt to content them by providing 360-degree assistance before, during and even after the completion of their projects.",
  },
  {
    title: "Our Culture",
    text: "With an aesthetic work culture and environment, we ensure all our team members face safety, comfort and value while working with us. We take care of every small and possible aspect to ensure our employees don’t feel discomfort. To ensure upliftment in our knowledge and skills, we also conduct various skilful activities routinely to ensure each of our employees experiences equal endeavours to excel in their domain. We’ve served numerous companies, and the number is still counting, which overall makes us the Best Digital Marketing Agency In India. We are ecstatic to have helped renowned businesses achieve excellence with our optimal digital marketing solutions.",
  },
];

function MissionSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % missionData.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        
       
        <div className="flex justify-center">
          <img
            src={missionImg}
            alt="Mission"
            className="w-full max-w-md rounded-3xl shadow-xl object-cover"
          />
        </div>

        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {missionData[active].title}
          </h2>

         
          <div className="flex gap-2 mb-6">
            <span className="w-10 h-1 bg-yellow-400 rounded-full"></span>
            <span className="w-4 h-1 bg-yellow-400 rounded-full"></span>
          </div>

          <p className="text-gray-600 text-lg leading-8">
            {missionData[active].text}
          </p>

         
          <div className="flex gap-3 mt-8">
            {missionData.map((_, index) => (
              <button
                key={index}
                onClick={() => setActive(index)}
                className={`rounded-full transition-all duration-300 ${
                  active === index
                    ? "w-8 h-3 bg-black"
                    : "w-3 h-3 bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default MissionSection;