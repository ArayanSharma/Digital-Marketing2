

import React, { useState, useEffect } from "react";

const reviews = [
  {
    name: "Rahul Sharma",
    role: "Business Owner",
    avatar: "R",
    text: "I already had one website which was not SEO-friendly and also not properly designed. It all started when I gave my project to one novice web designing company but this time, I’m out of words to express my gratitude to Digital Marketing King for such creative, apt and excellent work done just the way I wanted.Amazing SEO service. Our website traffic increased significantly within a few months.",
  },
  {
    name: "Priya Verma",
    role: "Marketing Manager",
    avatar: "P",
    text: "A heartfelt thanks to Digital Marketing King for bringing immense traffic, high ranking, boosted visibility and greater sales to my business. Indeed, their Search Engine Optimization services are a boon for multiple leading IT firms and businesses. They strive to provide promising results within the committed duration. Keep it up and kudos to their team!",
  },
  {
    name: "Aman Gupta",
    role: "Startup Founder",
    avatar: "A",
    text: "Being an owner of an E-commerce business, it was actually tough for me to join hands with any IT firm before validating their authenticity. All thanks to my friend who recommended me for Digital Marketing King. As their name speaks, they are truly adept and experienced in their niche. Thanks for such a wonderful deal!",
  },
];

const ReviewSection = () => {
  const [active, setActive] = useState(0);

  const [reviewForm, setReviewForm] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const [reviewMsg, setReviewMsg] = useState(null);
  const [reviewSubmitting, setReviewSubmitting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % reviews.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleReviewChange = (e) => {
    const { name, value } = e.target;

    setReviewForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReviewSubmit = async () => {
    if (
      !reviewForm.name ||
      !reviewForm.email ||
      !reviewForm.service ||
      !reviewForm.message
    ) {
      setReviewMsg({
        type: "error",
        text: "Please fill all fields.",
      });

      return;
    }

    try {
      setReviewSubmitting(true);

      

      setTimeout(() => {
        setReviewSubmitting(false);

        setReviewMsg({
          type: "success",
          text: "Review submitted successfully.",
        });

        setReviewForm({
          name: "",
          email: "",
          service: "",
          message: "",
        });
      }, 1500);
    } catch (error) {
      setReviewSubmitting(false);

      setReviewMsg({
        type: "error",
        text: "Something went wrong.",
      });
    }
  };

  return (
    <section className="w-full bg-[#f5a623] py-20 px-6">
      <div className="max-w-[1100px] mx-auto flex flex-col lg:flex-row gap-8 items-start relative z-10">

        {/* LEFT */}
        <div className="flex-1">
          <h2 className="text-[32px] font-black text-white mb-2">
            Review From Clients
          </h2>

          <div className="flex items-center gap-1.5 mb-8">
            <span className="block w-6 h-[3px] bg-white rounded-full opacity-70" />
            <span className="block w-3 h-[3px] bg-white rounded-full opacity-50" />
          </div>

       
          <div
            className="rounded-lg p-7 max-w-[480px] relative overflow-hidden"
            style={{ background: "#2d2d2d" }}
          >
            
            <div
              className="absolute top-0 right-0 w-0 h-0"
              style={{
                borderLeft: "50px solid transparent",
                borderTop: "50px solid #ef4444",
                opacity: 0.5,
              }}
            />

            <p className="text-[14px] text-gray-200 italic leading-[1.85] mb-5">
              "{reviews[active].text}"
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-[46px] h-[46px] rounded-lg flex items-center justify-center text-white font-black text-[18px]"
                  style={{ background: "#f59e0b" }}
                >
                  {reviews[active].avatar}
                </div>

                <div>
                  <p className="text-white font-bold text-[15px]">
                    {reviews[active].name}
                  </p>

                  <p className="text-gray-400 text-[12px]">
                    {reviews[active].role}
                  </p>
                </div>
              </div>

            
              <svg
                width="36"
                height="28"
                viewBox="0 0 36 28"
                fill="none"
                className="opacity-30"
              >
                <path
                  d="M0 28V16C0 7.2 5.6 1.6 16.8 0L18 3.2C12.4 4.4 9.6 7.6 9.6 12H16V28H0zM20 28V16C20 7.2 25.6 1.6 36.8 0L38 3.2C32.4 4.4 29.6 7.6 29.6 12H36V28H20z"
                  fill="white"
                />
              </svg>
            </div>
          </div>

          
          <div className="flex items-center gap-2 mt-5 ml-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === active ? 22 : 9,
                  height: 9,
                  background:
                    i === active
                      ? "#1f2937"
                      : "rgba(255,255,255,0.5)",
                }}
              />
            ))}
          </div>
        </div>

      
        <div
          className="w-full lg:w-[420px] rounded-lg p-6 flex-shrink-0"
          style={{ background: "#f0c060" }}
        >
          <h3 className="text-[22px] font-black text-gray-900 text-center leading-tight mb-2">
            Write a Review
          </h3>

          <div className="flex items-center justify-center gap-1.5 mb-5">
            <span className="block w-5 h-[3px] bg-teal-500 rounded-full" />
            <span className="block w-3 h-[3px] bg-teal-400 rounded-full" />
          </div>

          <div className="space-y-3">
            <div className="flex gap-3">
              <input
                type="text"
                name="name"
                placeholder="Name *"
                value={reviewForm.name}
                onChange={handleReviewChange}
                className="flex-1 bg-white/80 rounded px-3 py-2.5 text-[13px] placeholder-gray-400 outline-none border border-transparent focus:border-yellow-600 focus:bg-white transition-all"
              />

              <input
                type="email"
                name="email"
                placeholder="Email *"
                value={reviewForm.email}
                onChange={handleReviewChange}
                className="flex-1 bg-white/80 rounded px-3 py-2.5 text-[13px] placeholder-gray-400 outline-none border border-transparent focus:border-yellow-600 focus:bg-white transition-all"
              />
            </div>

            <select
              name="service"
              value={reviewForm.service}
              onChange={handleReviewChange}
              className="w-full bg-white/80 rounded px-3 py-2.5 text-[13px] text-gray-500 outline-none border border-transparent focus:border-yellow-600 focus:bg-white transition-all appearance-none cursor-pointer"
            >
              <option value="">Select Service *</option>
              <option>SEO</option>
              <option>Social Media Marketing</option>
              <option>PPC Advertising</option>
              <option>Web Development</option>
              <option>Content Marketing</option>
            </select>

            <textarea
              name="message"
              placeholder="Your review *"
              value={reviewForm.message}
              onChange={handleReviewChange}
              rows={5}
              className="w-full bg-white/80 rounded px-3 py-2.5 text-[13px] placeholder-gray-400 outline-none border border-transparent focus:border-yellow-600 focus:bg-white transition-all resize-none"
            />

            {reviewMsg && (
              <div
                className={`text-[13px] font-bold p-3 rounded ${
                  reviewMsg.type === "error"
                    ? "bg-red-100 text-red-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {reviewMsg.text}
              </div>
            )}

            <button
              onClick={handleReviewSubmit}
              disabled={reviewSubmitting}
              className="w-full bg-[#f5a623] hover:bg-yellow-500 text-gray-900 font-black py-2.5 rounded text-[13px] tracking-wide transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {reviewSubmitting ? "Submitting..." : "SUBMIT REVIEW"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;