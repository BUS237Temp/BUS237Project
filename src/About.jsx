import { useState } from "react";
import photoshop from "./assets/photoshop.png";
import cgi from "./assets/cgi.png";
import Reveal from "./Reveal";

function About() {
    const [menuOpen, setMenuOpen] = useState(false);

     return (
    <Reveal direction="left" className="about-section" id="about">

      {/* Main Content */}

      <div className="about-container">

        {/* Left Side */}

        <div className="about-text">

          <h2>What is</h2>

          <h1>
            Synthetic
            <br />
            Media?
          </h1>

          <div className="about-description">

            <p>
              Digital content that is artificially
              generated or digitally manipulated
              using technology.
            </p>

            <p>
              Includes both traditional digital
              editing and modern AI-generated
              content.
            </p>

          </div>

        </div>

        {/* Middle Cards */}

        <div className="media-grid">

          <Reveal delay={0} className="media-card">
            <h3>Photo and video editing</h3>
            <p>Photoshop, CapCut</p>
          </Reveal>

          <Reveal delay={100} className="media-card">
            <h3>CGI and VFX</h3>
            <p>
              Computer-generated imagery (CGI)
              and visual effects (VFX)
            </p>
          </Reveal>

          <Reveal delay={200} className="media-card">
            <h3>AI-generated Media</h3>
            <p>Images, videos, and voices</p>
          </Reveal>

          <Reveal delay={300} className="media-card">
            <h3>Deepfakes</h3>
            <p>and virtual influencers</p>
          </Reveal>

        </div>

        {/* Original PowerPoint Images */}

        <div className="about-images">

          <figure>
            <img
              src={photoshop}
              alt="Adobe Photoshop"
              className="photoshop-image"
            />
            <figcaption>
              This Photo by Unknown Author is
              licensed under CC BY-SA
            </figcaption>
          </figure>

          <figure>
            <img
              src={cgi}
              alt="CGI"
              className="cgi-image"
            />
            <figcaption>
              This Photo by Unknown Author is
              licensed under CC BY-SA
            </figcaption>
          </figure>

        </div>

      </div>

      {/* Bottom Information */}

      <div className="about-footer">

        <p>
          Synthetic media is not limited to AI-generated
          content; it has existed for decades and
          continues to evolve with technology.
        </p>

      </div>

    </Reveal>
  );
}

export default About;