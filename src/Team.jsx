import Reveal from "./Reveal";
import References from "./References";

const members = [
  {
    name: "Jordan Cecchetto",
    initials: "JC",
  },
  {
    name: "Alexander Chin",
    initials: "AC",
  },
  {
    name: "Joanna Liu",
    initials: "JL",
  },
  {
    name: "Hannah Nei",
    initials: "HN",
  },
  {
    name: "Nathan Roth",
    initials: "NR",
  },
];

function Team() {
  return (
    <section className="team-section" id="others">

      {/* Decorative Elements */}

      <div className="team-panel" aria-hidden="true" />

      <div className="team-star" aria-hidden="true">
        ✱
      </div>

      <div className="team-container">

        {/* Main Heading */}

        <Reveal direction="up" className="team-heading">

          <span className="team-label">
            GROUP 1
          </span>

          <h2>Meet the</h2>

          <h1>Team</h1>

          <p>
            BUS 237 — Introduction to Technology
          </p>

        </Reveal>

        {/* Team Member Cards */}

        <div className="team-cards">

  {members.map((member, index) => (

    <Reveal
      key={member.name}
      direction="up"
      delay={index * 100}
    >

      <article className="team-card">

        <div className="team-avatar">
          {member.initials}
        </div>

        <h3>{member.name}</h3>

        <p>Group 1</p>

      </article>

    </Reveal>

  ))}

</div>

      </div>

      <References />

      <div className="team-closing">

        <div
          className="closing-star"
          aria-hidden="true"
        >
          ✱
        </div>

        <div className="closing-content">

          <h2>Thank you for</h2>

          <h1>Listening!</h1>

          <p>Questions?</p>

          <a
            href="#home"
            className="back-to-top"
          >
            Back to top ↑
          </a>

        </div>

        {/* Footer */}

        <footer className="team-footer">

          <span>BUS 237</span>

          <span>Synthetic Media — Group 1</span>

          <span>2026</span>

        </footer>

      </div>

    </section>
  );
}

export default Team;