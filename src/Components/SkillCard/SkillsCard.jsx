import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaDownload,
  FaEye,
} from "react-icons/fa";
import "./SkillsCard.css";
import { toast, ToastContainer } from "react-toastify";
import skillsData from "./skillsData.js";

const SkillsCard = ({ embedded = false }) => {
  const carouselRef = useRef(null);
  const interactionRef = useRef({ hovered: false, focused: false });
  const [isInView, setIsInView] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const notify = () => toast.success("Resume Downloaded Successfully!");

  useEffect(() => {
    const carousel = carouselRef.current;

    if (!carousel) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(carousel);

    return () => observer.disconnect();
  }, []);

  const scrollCarousel = useCallback((direction) => {
    const carousel = carouselRef.current;
    const firstCard = carousel?.querySelector(".skill-card");

    if (!carousel || !firstCard) {
      return;
    }

    const gap = parseFloat(window.getComputedStyle(carousel).columnGap) || 0;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    carousel.scrollBy({
      left: direction * (firstCard.getBoundingClientRect().width + gap),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, []);

  useEffect(() => {
    const carousel = carouselRef.current;

    if (
      !carousel ||
      !isInView ||
      isPaused ||
      skillsData.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      const isAtEnd =
        carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 8;

      if (isAtEnd) {
        carousel.scrollLeft = 0;
        return;
      }

      scrollCarousel(1);
    }, 2000);

    return () => window.clearInterval(intervalId);
  }, [isInView, isPaused, scrollCarousel]);

  const updatePausedState = () => {
    setIsPaused(
      interactionRef.current.hovered || interactionRef.current.focused,
    );
  };

  return (
    <>
      <section className="skills">
        <header className="skills-heading">
          <p className="skills-eyebrow">02 / MY TOOLKIT</p>
          <h2 className="heading-text">Skills &amp; technologies</h2>
          <p className="skills-intro">
            A growing toolkit for designing, building, and bringing ideas to
            life.
          </p>
        </header>

        <div
          className="skill-carousel"
          role="region"
          aria-label="Skills carousel"
          onMouseEnter={() => {
            interactionRef.current.hovered = true;
            updatePausedState();
          }}
          onMouseLeave={() => {
            interactionRef.current.hovered = false;
            updatePausedState();
          }}
          onFocusCapture={() => {
            interactionRef.current.focused = true;
            updatePausedState();
          }}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              interactionRef.current.focused = false;
              updatePausedState();
            }
          }}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => updatePausedState()}
          onTouchCancel={() => updatePausedState()}
        >
          <div
            className="skill-carousel-track"
            ref={carouselRef}
            tabIndex={0}
            aria-label="Scroll to explore all skills"
            aria-live="off"
          >
            {skillsData.map((skill) => (
              <article className="skill-card" key={skill.id}>
                <i
                  className={skill.iconClass.replace(
                    /\sfa-(?:6x|beat-fade|beat|fade)\b/g,
                    "",
                  )}
                  style={{ color: skill.color }}
                  aria-hidden="true"
                />
                <h3>{skill.title}</h3>
              </article>
            ))}
          </div>

          <div className="skill-carousel-controls">
            <button
              className="skill-carousel-button"
              type="button"
              onClick={() => scrollCarousel(-1)}
              aria-label="Previous skills"
            >
              <FaChevronLeft aria-hidden="true" />
            </button>
            <button
              className="skill-carousel-button"
              type="button"
              onClick={() => scrollCarousel(1)}
              aria-label="Next skills"
            >
              <FaChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Resume section */}
      <section className="resume-section-wrap">
        <div className="resume-section">
          {!embedded && (
            <ToastContainer
              position="top-right"
              autoClose={3000}
              closeOnClick
              pauseOnHover
              theme="colored"
            />
          )}

          <a
            href="https://flowcv.com/resume/0hlckn6h7r88"
            download
            rel="noopener noreferrer"
            className="download-btn"
            onClick={notify}
          >
            <FaDownload aria-hidden="true" />
            <span>Download Resume</span>
          </a>
          <a
            href="https://flowcv.com/resume/0hlckn6h7r88"
            target="_blank"
            rel="noopener noreferrer"
            className="download-btn"
          >
            <FaEye aria-hidden="true" />
            <span>View Resume</span>
          </a>
        </div>
      </section>
    </>
  );
};

export default SkillsCard;
