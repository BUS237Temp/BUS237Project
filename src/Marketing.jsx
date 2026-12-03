import marketingImage from "./assets/marketing-14.jpg";

function Marketing() {
  return (
    <section
      className="marketing-section"
      id="marketing"
    >

      {/* Decorative Background */}

      <div className="marketing-star star-left">
        ✱
      </div>
      <div className="marketing-star star-right">
        ✱
      </div>
      <div className="marketing-container">

        {/* Main Image */}

        <div className="marketing-image">
          <img
            src={marketingImage}
            alt="AI in marketing and advertising"
          />
        </div>

        {/* Bottom Content */}

        <div className="marketing-content">

          {/* Left Side - Heading */}

          <div className="marketing-heading">
            <h2>Marketing &amp;</h2>
            <h1>Advertising</h1>
          </div>

          {/* Right Side - Information */}
          <div className="marketing-description">
            <ul>
              <li>
                Ads, images, voices, created
                heavily by AI.
              </li>

              <li>
                86% of video ad buyers plan
                to use AI for ads (IAB).
              </li>

              <li>
                Major platforms LinkedIn,
                TikTok, etc.
              </li>

              <li>
                Gap: 82% of ad executives
                believed young consumers
                felt positively.
              </li>

              <li>
                Only 45% did positive.
              </li>

              <li>
                Ex: Coca Cola made AI holiday
                ads 2024–2025, recently
                returned to live action.
              </li>

              <li>
                Ex: McDonald's Netherland AI
                Christmas commercial pulled.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Marketing;