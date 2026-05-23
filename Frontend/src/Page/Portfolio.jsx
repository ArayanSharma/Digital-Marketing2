// Portfolio.jsx

import "../Style/Portfolio.css";

import React, { useEffect } from "react";
import p1 from "../assets/1.webp";
import p2 from "../assets/2.webp";
import p3 from "../assets/3.webp";
import p4 from "../assets/4.webp";
import p5 from "../assets/5.webp";
import p6 from "../assets/6.webp";
import p7 from "../assets/7.webp";
import p8 from "../assets/8.webp";
import bg1 from "../assets/banner5.webp";


const portfolioImages = [
  p1,
  p2,
  p3,
  p4,
  p5,
  p6,
  p7,
  p8
];


const Portfolio = () => {
  useEffect(() => {
    const cards = document.querySelectorAll(".card");

    cards.forEach((card) => {
      const viewport = card.querySelector(".card-viewport");
      const img = card.querySelector(".scroll-img");

      let animationFrame;
      let current = 0;
      let target = 0;
      let hovered = false;

      const waitForImage = () => {
        return new Promise((resolve) => {
          if (img.complete && img.naturalHeight > 0) {
            resolve();
          } else {
            img.onload = () => resolve();
          }
        });
      };

      const handleMouseEnter = async () => {
        await waitForImage();

        const imageHeight =
          img.naturalHeight *
          (viewport.offsetWidth / img.naturalWidth);

        const maxScroll = -(imageHeight - viewport.offsetHeight);

        hovered = true;
        target = maxScroll;

        const animate = () => {
          if (!hovered) return;

          current += (target - current) * 0.025;

          img.style.transform = `translateY(${current}px)`;

          animationFrame = requestAnimationFrame(animate);
        };

        cancelAnimationFrame(animationFrame);
        animate();
      };

      const handleMouseLeave = () => {
        hovered = false;

        cancelAnimationFrame(animationFrame);

        const resetAnimation = () => {
          current += (0 - current) * 0.12;

          img.style.transform = `translateY(${current}px)`;

          if (Math.abs(current) > 0.5) {
            animationFrame =
              requestAnimationFrame(resetAnimation);
          } else {
            current = 0;
            img.style.transform = "translateY(0)";
          }
        };

        resetAnimation();
      };

      card.addEventListener(
        "mouseenter",
        handleMouseEnter
      );

      card.addEventListener(
        "mouseleave",
        handleMouseLeave
      );

      return () => {
        card.removeEventListener(
          "mouseenter",
          handleMouseEnter
        );

        card.removeEventListener(
          "mouseleave",
          handleMouseLeave
        );
      };
    });
  }, []);

  return (
    <div className="portfolio-page">
      {/* Banner */}
      <div
        className="banner"
        style={{
          backgroundImage: `url(${bg1})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          width: '100%',
        }}
      >
        <div className="banner-content">
          <h1>Portfolio</h1>
          <div className="breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <strong>Portfolio</strong>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="main">
        <h2 className="section-title">
          Check out Our Portfolio?
        </h2>

        <div className="title-dashes">
          <div className="dash dash1"></div>
          <div className="dash dash2"></div>
          <div className="dash dash3"></div>
        </div>

        {/* Grid */}
        <div className="grid">
          {portfolioImages.map((image, index) => (
            <div className="card" key={index}>
              <div className="card-viewport">
                <img
                  src={image}
                  alt={`Project ${index + 1}`}
                  className="scroll-img"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;