import React from "react";
import Home from "./Pages/Home";
import { Route, Routes } from "react-router-dom";
import Contact from "./Pages/Contact";
import About from "./Pages/About";
import Project from "./Pages/Project";
import Skills from "./Pages/Skills";
import Experiences from "./Pages/Experiences";
import Testimonials from "./Pages/Testimonials";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import Chatbot from "./Components/Chatbot/Chatbot";
import "./App.css";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/project" element={<Project />}></Route>
        <Route path="/experiences" element={<Experiences />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/skills" element={<Skills />}></Route>
        <Route path="/testimonials" element={<Testimonials />}></Route>
        <Route
          path="*"
          element={
            <center>
              <h3 style={{ color: "white" }}>
                Not Found Page <br /> 404
              </h3>
            </center>
          }
        ></Route>
      </Routes>
      <Chatbot />
      <div className="floating-contact-actions" aria-label="Contact options">
        <a
          className="floating-contact-action floating-contact-action--phone"
          href="tel:+916205721723"
          aria-label="Call +91 6205721723"
          title="Call +91 6205721723"
        >
          <FaPhoneAlt aria-hidden="true" />
        </a>
        <a
          className="floating-contact-action floating-contact-action--whatsapp"
          href="https://wa.me/916205721723"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with +91 6205721723"
          title="Chat on WhatsApp"
        >
          <FaWhatsapp aria-hidden="true" />
        </a>
      </div>
    </>
  );
};

export default App;
