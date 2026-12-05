import trustImage from "./assets/trust.png";
import Reveal from "./Reveal";

const statistics = [
  {
    title: "Nervous",
    text: "52% SAY AI PRODUCTS MAKE THEM NERVOUS",
  },
  {
    title: "More rules",
    text: "41% IN THE U.S. WANT TOUGHER AI RULES",
  },
  {
    title: "Top regulator",
    text: "EU TRUSTED MOST: 53% VS. U.S. 37%, CHINA 27%",
  },
];

function Trust() {
  return (
    <section className="trust-section" id="trust">

      {/* Decorative Asterisks */}

      <div className="trust-star star-left" aria-hidden="true">
        ✱
      </div>

      <div className="trust-star star-right" aria-hidden="true">
        ✱
      </div>

      <div className="trust-container">

        {/* Top Section */}

        <div className="trust-top">

          {/* Left Image */}

          <Reveal direction="left" className="trust-image">
            <img
              src={trustImage}
              alt="Illustration of trust in artificial intelligence"
              loading="lazy"
            />
          </Reveal>

          {/* Right Content */}

          <Reveal delay={250} direction="right" className="trust-content">

            <div className="trust-heading">
              <h2>A Race for</h2>
              <h1>Trust</h1>
            </div>

            <p>
              As AI content gets harder to spot,
              the race is no longer about who makes
              the best content, but whose content
              people believe. The public is uneasy
              and wants stronger rules.
            </p>

          </Reveal>

        </div>

        {/* Bottom Statistic Cards */}

        <div className="trust-cards">

  {statistics.map((stat, index) => (

    <Reveal
      key={stat.title}
      direction="up"
      delay={index * 120}
    >

      <article className="trust-card">

        <div className="trust-card-header">
          <h3>{stat.title}</h3>

          <span className="trust-card-icon">
            ✓
          </span>
        </div>

        <div className="trust-card-body">
          <p>{stat.text}</p>
        </div>

      </article>

    </Reveal>

  ))}

</div>

        <p className="trust-source">
          Source: Stanford HAI, AI Index Report 2026,
          Ch. 9 Public Opinion
        </p>

      </div>

    </section>
  );
}

export default Trust;