import React, { useEffect } from "react";
import Navbar from "../Components/Navbar/Navbar";
import Hero from "../Components/Hero/Hero";
import Footer from "../Components/Footer/Footer";
import About from "./About";
import Project from "./Project";
import Experiences from "./Experiences";
import Skills from "./Skills";
import Contact from "./Contact";
import Testimonials from "./Testimonials";
import { toast, ToastContainer } from "react-toastify";

const Home = () => {
  useEffect(() => {
    const hasVisited = localStorage.getItem("visited");

    if (!hasVisited) {
      // First time User come
      toast.info("! Welcome to my Portfolio !", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
      });

      // Ab set kar do taaki dobara toast na aaye
      localStorage.setItem("visited", "true");
    }
  }, []); // only on first load
  return (
    <>
      <ToastContainer />
      <Navbar />
      <section id="home" className="home-section">
        <Hero />
      </section>
      <section id="about" className="home-section">
        <About embedded />
      </section>
      <section id="project" className="home-section">
        <Project embedded />
      </section>
      <section id="experiences" className="home-section">
        <Experiences embedded />
      </section>
      <section id="skills" className="home-section">
        <Skills embedded />
      </section>
      <section id="testimonials" className="home-section">
        <Testimonials embedded />
      </section>
      <section id="contact" className="home-section">
        <Contact embedded />
      </section>
      <Footer />
    </>
  );
};

export default Home;
