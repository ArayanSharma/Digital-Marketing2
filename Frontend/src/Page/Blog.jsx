import React, { useEffect } from "react";
import "../Style/Blog.css";
import b1 from "../assets/google-partner.webp";
import b2 from "../assets/ppc-company-in-delhi.webp";
import b3 from "../assets/best-digital-marketing-agency-in-delhi.webp";
import b4 from "../assets/top-10-website-designing-company-in-gujurat.webp";
import b5 from "../assets/website-desingning-companies-in-delhi.webp";
import b6 from "../assets/top-5-seo-company-in-delhi-mini.webp";
import bannerBg from "../assets/banner5.webp";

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
  },
  {
    id: 4,
    image:
      b4,
    date: "07",
    month: "Apr",
    title: "Top 10 Best Website Designing Company in Gujarat",
    desc: "Find creative and modern website design companies in Gujarat.",
  },
  {
    id: 5,
    image:
      b5,
    date: "07",
    month: "Apr",
    title: "Best Website Designing Company in Delhi",
    desc: "Professional website design services for startups and businesses.",
  },
  {
    id: 6,
    image:
      b6,
    date: "20",
    month: "May",
    title: "Top 5 Seo Company in Delhi",
    desc: "Improve rankings and traffic with Delhi's leading SEO agencies.",
  },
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
      {/* HERO SECTION */}

      <div
        className="blog-hero"
        style={{
          backgroundImage: `url(${bannerBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          width: '100%',
        }}
      >
        <div className="overlay">
          <div className="blog-hero-inner">
            <h1>Our Blogs</h1>
            <div className="breadcrumb">
              <span>Home</span>
              <span className="slash">/</span>
              <span>Our Blogs</span>
            </div>
          </div>
        </div>
      </div>

      {/* BLOG SECTION */}

      <div className="blog-section">
        <div className="heading">
          <h2>
            Latest <span>Blog</span>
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