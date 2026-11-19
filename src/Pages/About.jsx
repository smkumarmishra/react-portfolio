import React from "react";
import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Footer/Footer";
import HeroImg from "../Components/Hero/HeroImg";
import AboutContent from "../Components/AboutContent/AboutContent";

const About = ({ embedded = false }) => {
  return (
    <div>
      {!embedded && <Navbar />}
      <HeroImg
        heading="About."
        paraText="I'm a full-stack MERN developer focused on responsive, user-friendly experiences."
      />
      <AboutContent />
      {!embedded && <Footer />}
    </div>
  );
};

export default About;
