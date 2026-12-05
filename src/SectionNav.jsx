import { useEffect, useState } from "react";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "What is Synthetic Media?" },
  { id: "importance", label: "Why It Matters" },
  { id: "content", label: "Synthetic Media in Business" },
  { id: "marketing", label: "Marketing & Advertising" },
  { id: "influencers", label: "Virtual Influencers" },
  { id: "deepfake", label: "Deepfake Fraud" },
  { id: "trust", label: "A Race for Trust" },
  { id: "verification", label: "What's Real" },
  { id: "others", label: "Meet the Team" },
];

function SectionNav() {
  const [activeSection, setActiveSection] =
    useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.innerHeight * 0.4;

      let currentSection = "home";

      sections.forEach(({ id }) => {
        const section = document.getElementById(id);

        if (section) {
          const sectionTop =
            section.getBoundingClientRect().top;

          if (sectionTop <= scrollPosition) {
            currentSection = id;
          }
        }
      });

      // Highlight the last section at the bottom
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5;

      if (atBottom) {
        currentSection = sections[sections.length - 1].id;
      }

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <nav
      className="section-nav"
      aria-label="Section navigation"
    >
      {sections.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          className={`section-nav-dot ${
            activeSection === id ? "active" : ""
          }`}
          aria-label={label}
          aria-current={
            activeSection === id ? "location" : undefined
          }
        >
          <span className="dot" />

          <span className="section-nav-tooltip">
            {label}
          </span>
        </a>
      ))}
    </nav>
  );
}

export default SectionNav;