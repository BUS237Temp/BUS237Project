import { useState } from "react";
import pictureOne from "./assets/picture1.jpg";
import pictureTwo from "./assets/picture2.jpg";
import Reveal from "./Reveal";


function Importance() {
  return (
    <section className="importance-section" id="importance">

      {/* Decorative background */}
      <div className="importance-panel" />
      <div className="importance-star">
        ✱
      </div>
      <div className="importance-container">

        {/* Left Side - Images */}

        <Reveal direction="left" className="importance-images">
          <img
            src={pictureOne}
            alt="Synthetic media example"
          />
          <figure>
            <img
              src={pictureTwo}
              alt="Synthetic media and technology"
            />
            <figcaption>
              This Photo by Unknown Author is
              licensed under CC BY-SA-NC
            </figcaption>
          </figure>
        </Reveal>

        {/* Right Side - Content */}

        <Reveal direction="right" delay={150} className="importance-content">

          <div className="importance-heading">
            <h2>Why does it</h2>
            <h1>Matter to us?</h1>
          </div>

          {/* Four Information Cards */}

          <div className="importance-grid">
            <article className="importance-card">
              <h3>Part of our everyday lives:</h3>
              <p>
                Appears in social media, advertisements,
                entertainment, and everyday apps.
              </p>
            </article>

            <article className="importance-card">
              <h3>Increased risk of scams:</h3>
              <p>
                Voice cloning and deepfakes can be
                used to impersonate people and
                commit financial fraud.
              </p>
            </article>

            <article className="importance-card">
              <h3>Privacy and consent:</h3>
              <p>
                Our photos and voices can potentially
                be manipulated or used without
                permission.
              </p>
            </article>

            <article className="importance-card">
              <h3>Business and Tech advancements:</h3>
              <p>
                Creates new opportunities for marketing,
                entertainment, personalization, and
                productivity.
              </p>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Importance;