import React from "react";
import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Footer/Footer";
import HeroImg from "../Components/Hero/HeroImg";
import SkillsCard from "../Components/SkillCard/SkillsCard";

const Skills = ({ embedded = false }) => {
  return (
    <div>
      {!embedded && <Navbar />}
      {/* <HeroImg
        heading="Skills."
        paraText="Technologies and tools I use to build web applications."
      /> */}
      <SkillsCard embedded={embedded} />
      {!embedded && <Footer />}
    </div>
  );
};

export default Skills;
