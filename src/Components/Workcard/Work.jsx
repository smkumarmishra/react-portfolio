import React, { useCallback, useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./WorkCard.css";

import WorkCard from "./WorkCard.jsx";

const Work = ({ workcardData }) => {
  const carouselRef = useRef(null);
  const interactionRef = useRef({ hovered: false, focused: false });
  const [isInView, setIsInView] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    carouselRef.current?.scrollTo({ left: 0, behavior: "auto" });
  }, [workcardData]);

  useEffect(() => {
    const carousel = carouselRef.current;

    if (!carousel || workcardData.length < 2) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(carousel);

    return () => observer.disconnect();
  }, [workcardData.length]);

  const scrollCarousel = useCallback((direction) => {
    const carousel = carouselRef.current;
    const firstCard = carousel?.querySelector(".project-card");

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
      workcardData.length < 2 ||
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
  }, [isInView, isPaused, scrollCarousel, workcardData.length]);

  const updatePausedState = () => {
    setIsPaused(
      interactionRef.current.hovered || interactionRef.current.focused,
    );
  };

  return (
    <div className="work-container">
      <div className="project-heading">
        {workcardData.length > 0 ? (
          <div
            className="project-carousel"
            role="region"
            aria-label="Projects carousel"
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
              className="project-container"
              ref={carouselRef}
              tabIndex={0}
              aria-label="Scroll to explore projects"
              aria-live="off"
            >
              {workcardData.map((data) => (
                <WorkCard
                  key={data.id ?? data.title}
                  imgsrc={data.imgsrc}
                  title={data.title}
                  text={data.text}
                  source={data.source}
                  view={data.view}
                />
              ))}
            </div>
            {workcardData.length > 1 && (
              <div className="project-carousel-controls">
                <button
                  className="project-carousel-button"
                  type="button"
                  onClick={() => scrollCarousel(-1)}
                  aria-label="Previous project"
                >
                  <FaChevronLeft aria-hidden="true" />
                </button>
                <button
                  className="project-carousel-button"
                  type="button"
                  onClick={() => scrollCarousel(1)}
                  aria-label="Next project"
                >
                  <FaChevronRight aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="project-empty">
            <h2>No project found.</h2>
          </div>
        )}
      </div>
    </div>
  );
};

export default Work;
