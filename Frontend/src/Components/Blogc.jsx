import React, { useEffect } from "react";
import "../Style/Blog.css";
import b1 from "../assets/google-partner.webp";
import b2 from "../assets/ppc-company-in-delhi.webp";
import b3 from "../assets/best-digital-marketing-agency-in-delhi.webp";


const blogs = [
  {
    id: 1,
    image: b1,
    date: "17",
    month: "Feb",
    title: "Google Partner in India.",
    desc: "An Ultimate Guide To Choosing The Perfect Google Premier Partner in India!",
  },
  {
    id: 2,
    image:b2,  
    date: "23",
    month: "May",
    title: "Best PPC Company in Delhi",
    desc: "Boost your sales with top PPC strategies and paid advertising solutions.",
  },
  {
    id: 3,
    image:
      b3,
    date: "08",
    month: "Apr",
    title: "Top 10 Best Digital Marketing Agency in Delhi",
    desc: "Explore the best digital marketing agencies helping brands grow online.",
  }
];

const BlogSection = () => {
  useEffect(() => {
    const cards = document.querySelectorAll(".blog-card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="blog-page">
    
      {/* BLOG SECTION */}

      <div className="blog-section">
        <div className="heading">
          <h2>
            Check Out Our Blog
          </h2>

          <div className="underline"></div>
        </div>

        <div className="blog-grid">
          {blogs.map((blog, index) => (
            <article
              className="blog-card"
              key={blog.id}
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="blog-image">
                <img src={blog.image} alt={blog.title} />
              </div>

              <div className="blog-content">
                <div className="date-box">
                  <span className="date">{blog.date}</span>
                  <span className="month">{blog.month}</span>
                </div>

                <div className="content">
                  <p className="author">
                    Posted by Digital Marketing King
                  </p>

                  <h3>{blog.title}</h3>

                  <p className="desc">{blog.desc}</p>
                </div>
              </div>

              <div className="line"></div>
              <div className="dot"></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;