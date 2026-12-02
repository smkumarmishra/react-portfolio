import {
  FaGitSquare,
  FaHome,
  FaLinkedin,
  FaMailBulk,
  FaPhone,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Footer.css";
import skm2 from "../../assets/skm2.jpeg";

import React from "react";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <div className="footer-cta">
          <div>
            <span className="footer-eyebrow">HAVE A PROJECT IN MIND?</span>
            <h2>Let&apos;s make it happen.</h2>
          </div>
          <a className="footer-cta-link" href="mailto:saurbhkmishra@gmail.com">
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="footer-main">
          <div className="footer-brand">
            <Link className="footer-wordmark" to="/" aria-label="Home">
              <img className="footer-profile-image" src={skm2} alt="" />
              <span>Saurabh Mishra</span>
            </Link>
            <p>
              A personal portfolio showcasing my work, skills, and the things
              I&apos;m passionate about building.
            </p>
          </div>

          <div className="footer-contact">
            <h3>Say hello</h3>
            <a href="mailto:saurbhkmishra@gmail.com">
              <FaMailBulk aria-hidden="true" />
              <span>saurbhkmishra@gmail.com</span>
            </a>
            <a href="tel:+916205721723">
              <FaPhone aria-hidden="true" />
              <span>+91 6205721723</span>
            </a>
            <p className="footer-location">
              <FaHome aria-hidden="true" />
              <span>Noida, India</span>
            </p>
          </div>

          <div className="footer-social">
            <h3>Find me online</h3>
            <p>Let&apos;s connect and create something great.</p>
            <div className="footer-social-links">
              <a
                href="https://www.linkedin.com/in/saurbh-mishra/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
              >
                <FaLinkedin aria-hidden="true" />
              </a>
              <a
                href="https://github.com/smkumarmishra"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
              >
                <FaGitSquare aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Saurabh Mishra</span>
          <span>Designed with care <span aria-hidden="true">✦</span></span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
