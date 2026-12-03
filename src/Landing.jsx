import { useState, useEffect } from "react";
import hero from "./assets/hero.png";

function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Detect the current section while scrolling
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "content", "others"];
      const scrollPosition = window.scrollY + 150;

      let currentSection = "home";

      sections.forEach((id) => {
        const section = document.getElementById(id);

        if (section) {
          const sectionTop =
            section.getBoundingClientRect().top + window.scrollY;

          if (scrollPosition >= sectionTop) {
            currentSection = id;
          }
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close mobile menu when a link is clicked
  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <section className="landing" id="home">

      {/* Decorative background */}
      <div className="side-panel" />

      <div className="asterisk asterisk-top" />
      <div className="asterisk asterisk-bottom" />

      {/* Navigation */}
      <header className="navbar">
        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>

          <a
            href="#home"
            className={activeSection === "home" ? "active" : ""}
            onClick={handleNavClick}
          >
            Introduction
          </a>

          <a
            href="#about"
            className={activeSection === "about" ? "active" : ""}
            onClick={handleNavClick}
          >
            About
          </a>

          <a
            href="#content"
            className={activeSection === "content" ? "active" : ""}
            onClick={handleNavClick}
          >
            Content
          </a>

          <a
            href="#others"
            className={activeSection === "others" ? "active" : ""}
            onClick={handleNavClick}
          >
            Others
          </a>

        </nav>

        <button
          className="menu-button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      {/* Course Title */}
      <div className="course-title">
        BUS237: INTRODUCTION TO TECHNOLOGY
      </div>

      {/* Main heading */}
      <div className="hero-content">
        <h1>
          Synthetic
          <br />
          Media
        </h1>
      </div>

      {/* Robot hand */}
      <img
        src={hero}
        alt="Futuristic robotic hand"
        className="robot-hand"
      />

    </section>
  );
}

export default Landing;