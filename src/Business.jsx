
import businessVideo from "./assets/business-video.mp4";
import businessPoster from "./assets/business-poster.png";
import Reveal from "./Reveal";

function Business() {
  return (
    <section className="business-section" id="content">

      {/* Decorative background */}
      <div className="business-panel" />
      <div className="business-star" aria-hidden="true">
      </div>

      <div className="business-container">

        {/* Left Side - Text */}

        <Reveal direction="left" className="business-content">
          <div className="business-heading">
            <h2>Synthetic Media</h2>
            <h1>In Business</h1>
          </div>

          <div className="business-description">
            <h3>
              From text to video, no camera needed.
            </h3>
            <ul>
              <li>
                Companies use AI presenters to turn
                scripts into training, internal
                communications, and sales videos.
              </li>
              <li>
                Synthesia can cut costs.
              </li>
              <li>
                Can translate videos into 80+ languages.
              </li>
              <li>
                Companies include SAP, DuPont and
                Palfinger.
              </li>
              <li>
                Low production costs and faster
                turnaround.
              </li>
              <li>
                However, subscription fees and
                impersonal avatars are drawbacks.
              </li>
            </ul>
          </div>
        </Reveal>

        {/* Right Side - Original Video */}

        <Reveal direction="right" delay={200} className="business-media">

          <video
            className="business-video"
            src={businessVideo}
            poster={businessPoster}
            controls
            playsInline
            preload="metadata"
            aria-label="Synthetic media business example"
          />

        </Reveal>

      </div>

    </section>
  );
}

export default Business;