import deepfakeImage from "./assets/deepfake-fraud.png";
import Reveal from "./Reveal";

function Deepfake() {
  return (
    <section
      className="deepfake-section"
      id="deepfake"
    >

      <div className="deepfake-container">

        {/* Left Side - Image and Shapes */}

        <Reveal direction="left" className="deepfake-visual">

          <div className="deepfake-panel" />

          <img
            src={deepfakeImage}
            alt="Hand typing on a red illuminated keyboard"
            className="deepfake-image"
            loading="lazy"
          />

          <div
            className="deepfake-star"
            aria-hidden="true"
          >
            <span />
            <span />
            <span />
            <span />
          </div>

        </Reveal>

        {/* Right Side - Content */}

        <Reveal direction="right" className="deepfake-content">

          <div className="deepfake-heading">

            <h2>AI in use</h2>

            <h1>Deepfake Fraud</h1>

          </div>

          <div className="deepfake-description">

            <ul>

              <li>
                Scammers use fake voices, faces
                and live video of real people.
              </li>

              <li>
                Short audio clips from social
                media are enough to clone a
                voice with AI.
              </li>

              <li>
                Cloned voice pretending to be
                a family member in trouble
                asking for money.
              </li>

              <li>
                Arup, a design firm, had a video
                call with a fake version of their
                CFO in 2024, leading to a
                <strong> $25M loss.</strong>
              </li>

              <li>
                Around <strong>$972M</strong> recorded
                deepfake losses in 2026 so far.
              </li>

            </ul>

          </div>

        </Reveal>

      </div>

    </section>
  );
}

export default Deepfake;