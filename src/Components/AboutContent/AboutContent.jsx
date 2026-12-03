import React from "react";
import { Link } from "react-router-dom";
import react1 from "../../assets/react1.jpg";
import react2 from "../../assets/react2.webp";
import "./AboutContent.css";

const AboutContent = () => {
  return (
    <section className="about-content" aria-labelledby="about-content-title">
      <div className="about-content__copy">
        <p className="about-content__eyebrow">01 / A LITTLE ABOUT ME</p>
        <h2 id="about-content-title">
          I build digital
          <span> experiences</span>
          <br />
          with purpose.
        </h2>
        <p className="about-content__description">
          I&apos;m a React-focused full-stack developer passionate about
          creating responsive, user-friendly web experiences. I enjoy turning
          thoughtful ideas into polished interfaces that feel great to use.
        </p>
        <div className="about-content__focus">
          <span className="about-content__focus-dot" aria-hidden="true" />
          <span>React · JavaScript · MERN stack</span>
        </div>
        <Link to="/contact" className="about-content__contact">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <div className="about-content__visual">
        <div className="about-content__visual-glow" aria-hidden="true" />
        <figure className="about-content__image about-content__image--back">
          <img src={react2} alt="React website development illustration" />
        </figure>
        <figure className="about-content__image about-content__image--front">
          <img src={react1} alt="React dashboard interface preview" />
        </figure>
        <div className="about-content__visual-label">
          <span aria-hidden="true">✳</span> Thoughtful by design
        </div>
        <span className="about-content__visual-index" aria-hidden="true">
          01 — 02
        </span>
      </div>
    </section>
  );
};

export default AboutContent;
