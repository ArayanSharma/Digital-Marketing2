import React, { useEffect, useRef, useState } from "react";
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { HiOfficeBuilding } from "react-icons/hi";
import { MdGroups } from "react-icons/md";
import { BsRocketTakeoffFill } from "react-icons/bs";
import { FaFlagCheckered } from "react-icons/fa";
import { AiFillTrophy } from "react-icons/ai";
import "../Style/Contact.css";

const stats = [
  { icon: <MdGroups />, title: "Active clients", value: 200 },
  { icon: <BsRocketTakeoffFill />, title: "Projects Done", value: 570 },
  { icon: <FaFlagCheckered />, title: "Success Rate", value: 98, suffix: "%" },
  { icon: <AiFillTrophy />, title: "Awards", value: 50, suffix: "+" },
];

const Contact= () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [counts, setCounts] = useState(stats.map(() => 0));
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    service: "",
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;

    const duration = 1400;
    const start = performance.now();

    const animate = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);

      setCounts(
        stats.map((item) =>
          Math.floor((item.value || 0) * easeOutCubic)
        )
      );

      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [visible]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          mobile: formData.mobile,
          service: formData.service,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        alert("Message sent successfully!");
        setFormData({ name: "", mobile: "", service: "" });
      } else {
        alert(data.error || "Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Connection error. Please make sure the server is running on localhost:5000");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="idea-section" ref={sectionRef}>
      <div className="idea-container">
        <div className={`idea-grid ${visible ? "is-visible" : ""}`}>
          <div className="idea-form-card slide-up-left">
            <div className="heading-box">
              <h2>Let's Talk About Your Idea</h2>
              <div className="custom-border">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>

            <div className="form-content">
              <h3>Connect with</h3>
              <p>Schedule A Call</p>

              <form className="contact-form" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
                <input
                  type="tel"
                  name="mobile"
                  placeholder="Mobile Number"
                  value={formData.mobile}
                  onChange={handleInputChange}
                  required
                />
                <input
                  type="text"
                  name="service"
                  placeholder="Service"
                  value={formData.service}
                  onChange={handleInputChange}
                  required
                />
                <button type="submit" disabled={loading}>
                  {loading ? "SUBMITTING..." : "SUBMIT"}
                </button>
              </form>
            </div>
          </div>

          <div className="contact-info-card slide-up-right">
            <h2 className="company-title">
              <HiOfficeBuilding />
              Digital Marketing King
            </h2>

            <div className="info-list">
              <div className="info-item">
                <FaPhoneAlt />
                <span>+91-9910075663</span>
              </div>

              <div className="info-item">
                <FaPhoneAlt />
                <span>+91-8130253578</span>
              </div>

              <div className="info-item">
                <FaWhatsapp />
                <span>+91-9910075663</span>
              </div>

              <div className="info-item">
                <FaEnvelope />
                <span>info@digitalmarketingking.in</span>
              </div>

              <div className="info-item align-start">
                <FaMapMarkerAlt />
                <span>
                  A-3A, 1st floor, Milap Nagar, Uttam Nagar,
                  New Delhi -110059, India
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="stats-grid">
          {stats.map((item, index) => (
            <div
              key={index}
              className={`stat-card ${visible ? "pop-in" : ""}`}
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="stat-icon">{item.icon}</div>
              <h4>{item.title}</h4>
              <h3>
                {counts[index]}
                {item.suffix || "+"}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;