import React from "react";
import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Footer/Footer";
import HeroImg from "../Components/Hero/HeroImg";
import ContactForm from "../Components/ContactForm/ContactForm";

const Contact = ({ embedded = false }) => {
  return (
    <div>
      {!embedded && <Navbar />}
      <HeroImg
        heading="Contact."
        paraText="Have a project in mind? I would love to hear from you."
      />
      <ContactForm embedded={embedded} />
      {!embedded && <Footer />}
    </div>
  );
};

export default Contact;
