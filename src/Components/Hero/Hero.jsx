import "./Hero.css";
import React from "react";
import skm2 from "../../assets/skm2.jpeg";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div className="hero">
      <div className="mask">
        <img className="intro-img" src={skm2} alt="" />
      </div>
      <div className="content">
        <h4>PASSIONATE ABOUT BUILDING FOR THE WEB</h4>
        <h1>Full Stack MERN Developer</h1>
        <h2>React &amp; Full-Stack MERN Development</h2>
        <div className="btn-container">
          <Link to="/project" className="btn">
            Project
          </Link>
          <Link to="/contact" className="btn-light">
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
