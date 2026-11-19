import React, { useState } from "react";
import {
  FaArrowLeft,
  FaArrowRight,
  FaQuoteLeft,
  FaStar,
} from "react-icons/fa";
import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Footer/Footer";
import reviewerAvatarOne from "../assets/testimonial-avatar-01.svg";
import reviewerAvatarTwo from "../assets/testimonial-avatar-02.svg";
import reviewerAvatarThree from "../assets/testimonial-avatar-03.svg";
import "./Testimonials.css";

const testimonials = [
  {
    name: "Chris Philipose",
    designation: "CEO · Superchat",
    rating: 5,
    review:
      "Working with Saurbh on web development tasks has been a positive experience. He approaches challenges with a learning mindset and focuses on creating practical solutions. His interest in frontend development, API integration, and improving user experience reflects his passion for technology.",
    id: "reviewer-one",
    avatar: reviewerAvatarOne,
  },
  {
    name: "Elavarasi Kumar",
    designation: "Mentor · Nullclass",
    rating: 4,
    review:
      "Saurbh has shown a strong interest in full-stack web development and building end-to-end applications. His experience with React.js, Node.js, REST APIs, and database integration provides a solid foundation for continued growth. With consistent practice and real-world project experience, he has the potential to become an excellent full-stack developer..",
    id: "reviewer-two",
    avatar: reviewerAvatarTwo,
  },
  {
    name: "Rounit Raj",
    designation: "Founder · Pahadi-Patti",
    rating: 5,
    review:
      "Saurbh demonstrates dedication, professionalism, and a genuine interest in delivering useful web solutions. He understands the importance of responsive design, functional features, and a smooth user experience. His positive attitude and willingness to learn make him promising as a software developer..",
    id: "reviewer-three",
    avatar: reviewerAvatarThree,
  },
];

const Testimonials = ({ embedded = false }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTestimonial = testimonials[activeIndex];

  const showPrevious = () => {
    setActiveIndex(
      (currentIndex) =>
        (currentIndex - 1 + testimonials.length) % testimonials.length,
    );
  };

  const showNext = () => {
    setActiveIndex((currentIndex) => (currentIndex + 1) % testimonials.length);
  };

  return (
    <div className="testimonials-page">
      {!embedded && <Navbar />}

      <section className="testimonials-section">
        <div className="testimonials-heading">
          <span className="testimonials-eyebrow">WORDS & TRUST</span>
          <h1>Testimonials</h1>
          <p>
            A space for feedback from clients and collaborators. Every card
            below is sample content to replace with verified testimonials.
          </p>
        </div>

        <div
          className="testimonial-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Testimonials"
        >
          <span className="testimonial-orbit testimonial-orbit--one" />
          <span className="testimonial-orbit testimonial-orbit--two" />

          <article
            key={activeIndex}
            className="testimonial-card"
            aria-live="polite"
            aria-label={`Sample testimonial ${activeIndex + 1} of ${testimonials.length}`}
          >
            <div className="testimonial-card-top">
              <span className="testimonial-sample-label">REVIEW CONTENT</span>
              <FaQuoteLeft
                className="testimonial-quote-icon"
                aria-hidden="true"
              />
            </div>

            <blockquote className="testimonial-review">
              “{activeTestimonial.review}”
            </blockquote>

            <div className="testimonial-card-bottom">
              <div className="testimonial-profile">
                <img
                  className="testimonial-avatar"
                  src={activeTestimonial.avatar}
                  alt=""
                />
                <div className="testimonial-person">
                  <h2>{activeTestimonial.name}</h2>
                  <p>{activeTestimonial.designation}</p>
                </div>
              </div>

              <div
                className="testimonial-rating"
                role="img"
                aria-label={`Sample rating: ${activeTestimonial.rating} out of 5`}
              >
                <div className="testimonial-stars" aria-hidden="true">
                  {Array.from(
                    { length: activeTestimonial.rating },
                    (_, index) => (
                      <FaStar key={index} />
                    ),
                  )}
                </div>
                <span>{activeTestimonial.rating}.0</span>
              </div>
            </div>
          </article>

          <div className="testimonial-controls">
            <button
              className="testimonial-arrow"
              type="button"
              onClick={showPrevious}
              aria-label="Previous testimonial"
            >
              <FaArrowLeft aria-hidden="true" />
            </button>

            <div
              className="testimonial-pagination"
              role="group"
              aria-label="Choose testimonial"
            >
              {testimonials.map((testimonial, index) => (
                <button
                  className={
                    index === activeIndex
                      ? "testimonial-dot active"
                      : "testimonial-dot"
                  }
                  key={testimonial.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show sample testimonial ${index + 1}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                />
              ))}
            </div>

            <button
              className="testimonial-arrow"
              type="button"
              onClick={showNext}
              aria-label="Next testimonial"
            >
              <FaArrowRight aria-hidden="true" />
            </button>
          </div>

          <p className="testimonial-count">
            {String(activeIndex + 1).padStart(2, "0")}{" "}
            <span>/ {String(testimonials.length).padStart(2, "0")}</span>
          </p>
        </div>
      </section>

      {!embedded && <Footer />}
    </div>
  );
};

export default Testimonials;
