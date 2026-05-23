import React, { useState } from "react";
import "../Style/Faq.css";

const faqData = [
  {
    question: "Whom can we help with business templates, custom web designing and mobile app development?",
    answer:
      "Digital Marketing King offers a 360-degree yet comprehensive range of business IT solutions. So, we welcome anyone from any corner of the world to obtain any IT business service as required for your business, irrespective of its domain, background and scale.",
  },
  {
    question: "Which digital marketing technique is best - SEO, SMO, SMM, or PPC?",
    answer:
      "All the techniques of digital marketing - SEO, SMO, SMM, and PPC are best and worthwhile in their own ways. Depending on your business analysis and its current requirement, you can choose the one that directs roots to your current business needs.   ",
  },
  {
    question: "How much does Digital Marketing King cost for its IT services?",
    answer:
      "Different services have different prices. You can review our pricing plans to understand what fits your budget and current business needs. We provide our clients with full assistance and guidance before, during and even after the project completion.",
  },
  {
    question: "Will you be aware at each stage of your project operations & proceedings?",
    answer:
      "Definitely, yes! Digital Marketing King has been a renowned name in the IT industry for the past decade. And it ensures complete transparency with its clients and a failure-proof working module.",
  },
  {
    question: "Who will be in charge of providing the content for digital marketing?",
    answer:
      "We would require mandatory data about your business or brand, encompassing its establishment, motive and purpose. It will help our Content Marketing professionals create impactful content to influence your audience about your business.",
  },
   {
    question: "Why should you choose us as your Google SEM & Digital Marketing Partner?",
    answer:
      "Though there are many reasons why you should consider us every then and now to get assistance in Digital Marketing and other different aspects associated with it. But, the prominent one is we’re assured in terms of quality and quantity. Our biggest fortitude is having a team of professionals with authentic validation to cater for this domain.",
  },
  {
    question: "How do we keep up with the SEO upgrades?",
    answer:
      "An SEO company will spot chances to get links from websites in your field, reputable directories, and several other places. By making sure the link relates to content that will benefit the reader, the goal is to drive traffic from these channels.",
  },
  {
    question: "How is web development & designing crucially significant on direct sales or income generation?",
    answer:
      "With the advancement of technologies and innovations, competition has reached a pinnacle. To cope in this cut-throat competitive market, every business owner, investor and entrepreneur needs a business webpage to create an elegant yet direct window to communicate with the audience and fulfill their needs.",
  }
   
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="faq-container">
        <h2 className="faq-title">( FAQ ) Frequently Asked Questions</h2>

        <div className="faq-list">
          {faqData.map((faq, index) => (
            <div
              className={`faq-item ${
                activeIndex === index ? "active" : ""
              }`}
              key={index}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>
                <span className="faq-icon">
                  {activeIndex === index ? "-" : "+"}
                </span>
              </button>

              <div
                className={`faq-answer-wrapper ${
                  activeIndex === index ? "show" : ""
                }`}
              >
                <p className="faq-answer">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;