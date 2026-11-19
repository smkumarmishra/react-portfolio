import "./HeroImg.css";
import React from "react";

const HeroImg = ({ heading, paraText }) => {
  return (
    <div className="hero-img">
      <div className="heading">
        <h1>{heading}</h1>
        <p>{paraText}</p>
      </div>
    </div>
  );
};

export default HeroImg;
