import influencerImage from "./assets/influencer.png";
import Reveal from "./Reveal.jsx";

function Influencers() {
  return (
    <section
      className="influencers-section"
      id="influencers"
    >

      {/* Decorative Asterisk */}

      <div
        className="influencers-star"
        aria-hidden="true"
      >
      </div>

      <div className="influencers-container">

        {/* Left Side - Original Image */}

        <Reveal
        className="influencers-image"
        delay={150}
        direction="left">

          <img
            src={influencerImage}
            alt="Lil Miquela, a virtual influencer"
            loading="lazy"
          />

        </Reveal>

        {/* Right Side - Content */}

        <Reveal 
        className="influencers-content"
        delay={150}>

          <div className="influencers-heading">

            <h2>Virtual Influencers &amp;</h2>

            <h1>AI Creators</h1>

          </div>

          <div className="influencers-description">

            <ul>

              <li>
                Fictional online personas built
                with CGI and AI.
              </li>

              <li>
                Popular virtual creators such as
                Lil Miquela (pictured left).
              </li>

              <li>
                Brands work with them because they
                are cheaper and easier to control.
              </li>

              <li>
                ~$9K per post for Lil Miquela vs
                up to $250K for a real influencer's
                post.
              </li>

              <li>
                Market worth $12B+ and growing fast.
              </li>

            </ul>

          </div>

        </Reveal>

      </div>

    </section>
  );
}

export default Influencers;