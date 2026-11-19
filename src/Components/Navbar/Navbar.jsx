import React, { useEffect, useState } from "react";
import "./Navbar.css";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import skm2 from "../../assets/skm2.jpeg";

const Navbar = () => {
  const [humburgerClick, setHumburgerClick] = useState(false);
  const [bgColorHed, setBgColorHed] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { pathname } = useLocation();

  useEffect(() => {
    const sectionIds = [
      "home",
      "about",
      "project",
      "experiences",
      "skills",
      "testimonials",
      "contact",
    ];

    const updateNavbar = () => {
      setBgColorHed(window.scrollY >= 1);

      if (pathname !== "/") {
        setActiveSection(pathname.slice(1));
        return;
      }

      const scrollPosition = window.scrollY + 120;
      const currentSection = sectionIds.reduce((activeId, sectionId) => {
        const section = document.getElementById(sectionId);
        return section && section.offsetTop <= scrollPosition
          ? sectionId
          : activeId;
      }, "home");

      setActiveSection(currentSection);
    };

    updateNavbar();
    window.addEventListener("scroll", updateNavbar);
    window.addEventListener("resize", updateNavbar);

    return () => {
      window.removeEventListener("scroll", updateNavbar);
      window.removeEventListener("resize", updateNavbar);
    };
  }, [pathname]);

  const handleNavClick = (event, sectionId) => {
    setHumburgerClick(false);

    if (pathname === "/") {
      event.preventDefault();
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleClick = () => {
    setHumburgerClick((isOpen) => !isOpen);
  };

  const navClass = (sectionId) =>
    activeSection === sectionId ? "nav-link active" : "nav-link";

  return (
    <>
      <div className={bgColorHed ? "header header-bg" : "header"}>
        <div className="logo-section">
          <h2 className="logo-text">
            <Link
              to="/"
              className="logo"
              onClick={(event) => handleNavClick(event, "home")}
            >
              <img
                className="nav-logo-image"
                src={skm2}
                alt="logo-profile-image"
              />
              <span className="nav-logo-wordmark">
                <span className="logo-text-1">Portfolio</span>
                {/* <span className="logo-text-2">folio</span> */}
              </span>
            </Link>
          </h2>
        </div>
        <div className="NavList-container">
          <ul className={humburgerClick ? "navLists active" : "navLists"}>
            <li>
              <Link
                to="/"
                className={navClass("home")}
                aria-current={activeSection === "home" ? "page" : undefined}
                onClick={(event) => handleNavClick(event, "home")}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className={navClass("about")}
                aria-current={activeSection === "about" ? "page" : undefined}
                onClick={(event) => handleNavClick(event, "about")}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/project"
                className={navClass("project")}
                aria-current={activeSection === "project" ? "page" : undefined}
                onClick={(event) => handleNavClick(event, "project")}
              >
                Project
              </Link>
            </li>
            <li>
              <Link
                to="/experiences"
                className={navClass("experiences")}
                aria-current={
                  activeSection === "experiences" ? "page" : undefined
                }
                onClick={(event) => handleNavClick(event, "experiences")}
              >
                Experiences
              </Link>
            </li>
            <li>
              <Link
                to="/skills"
                className={navClass("skills")}
                aria-current={activeSection === "skills" ? "page" : undefined}
                onClick={(event) => handleNavClick(event, "skills")}
              >
                Skills
              </Link>
            </li>
            <li>
              <Link
                to="/testimonials"
                className={navClass("testimonials")}
                aria-current={
                  activeSection === "testimonials" ? "page" : undefined
                }
                onClick={(event) => handleNavClick(event, "testimonials")}
              >
                Testimonials
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className={navClass("contact")}
                aria-current={activeSection === "contact" ? "page" : undefined}
                onClick={(event) => handleNavClick(event, "contact")}
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
        {/* for mobile devices */}
        {/* Hamburger icon */}
        <div className="humburger" onClick={handleClick}>
          {humburgerClick ? (
            <FaTimes size={20} style={{ color: "#fff", cursor: "pointer" }} />
          ) : (
            <FaBars size={20} style={{ color: "#fff", cursor: "pointer" }} />
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;
