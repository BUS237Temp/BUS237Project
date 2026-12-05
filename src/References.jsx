import Reveal from "./Reveal";

const references = [
  {
    author: "Clegg, N.",
    date: "2024, February 6",
    title:
      "Labeling AI-generated images on Facebook, Instagram and Threads",
    publisher: "Meta",
    url: "https://about.fb.com/news/2024/02/labeling-ai-generated-images-on-facebook-instagram-and-threads/",
  },
  {
    author: "CMS",
    date: "2026, August 5",
    title:
      "EU AI Act transparency: Real-world examples",
    url: "https://cms.law/en/gbr/legal-updates/eu-ai-act-transparency-real-world-examples",
  },
  {
    author:
      "Coalition for Content Provenance and Authenticity",
    date: "n.d.",
    title:
      "C2PA and Content Credentials explainer (Version 2.2)",
    url: "https://c2pa.org/",
  },
  {
    author: "European Commission",
    date: "n.d.",
    title:
      "Guidelines on transparency obligations for providers and deployers of certain AI systems",
    url: "https://digital-strategy.ec.europa.eu/policies/guidelines-transparency-ai-generated-content",
  },
  {
    author: "Google DeepMind",
    date: "n.d.",
    title: "SynthID",
    url: "https://deepmind.google/technologies/synthid/",
  },
  {
    author: "H&M Group",
    date: "2025, July 2",
    title:
      "H&M continues its exploration of creativity with AI",
    url: "https://hmgroup.com/news/hm-continues-its-exploration-of-creativity-with-ai/",
  },
  {
    author: "Poushter, J., & Corichi, M.",
    date: "2025, October 15",
    title:
      "Trust in the EU, U.S. and China to regulate use of AI",
    publisher: "Pew Research Center",
    url: "https://www.pewresearch.org/global/2025/10/15/trust-in-the-eu-u-s-and-china-to-regulate-use-of-ai/",
  },
  {
    author: "Reuters",
    date: "2025, June 2",
    title:
      "Meta aims to fully automate advertising with AI by 2026, WSJ reports",
    publisher: "Reuters",
    url: "https://www.reuters.com/business/media-telecom/meta-aims-fully-automate-advertising-with-ai-by-2026-wsj-reports-2025-06-02/",
  },
  {
    author:
      "Stanford Institute for Human-Centered Artificial Intelligence",
    date: "2026",
    title: "AI Index report 2026: Public opinion",
    publisher: "Stanford University",
    url: "https://hai.stanford.edu/ai-index/2026-ai-index-report/public-opinion",
  },
  {
    author: "University of Waterloo",
    date: "2025, July 23",
    title:
      "Watermarks offer no defense against deepfakes",
    url: "https://uwaterloo.ca/news/media/watermarks-offer-no-defense-against-deepfakes",
  },
  {
    author: "Zalando",
    date: "2026, May 6",
    title: "How Zalando tells better stories",
    url: "https://corporate.zalando.com/en/technology/how-zalando-tells-better-stories",
  },
];

function References() {
  return (
    <section
      className="references-section"
      id="references"
    >
      <div className="references-container">

        {/* Section Heading */}

        <Reveal direction="up" className="references-heading">

          <span className="references-label">
            RESEARCH & SOURCES
          </span>

          <h2>References</h2>

          <p>
            Explore the research, reports and sources
            behind our presentation on synthetic media.
          </p>

        </Reveal>

        {/* Expandable Reference List */}

        <details className="references-dropdown">

          <summary>

            <div className="references-summary-text">

              <span className="references-summary-title">
                View all {references.length} references
              </span>

              <span className="references-summary-description">
                Research and supporting materials. Click to expand.
              </span>

            </div>

            <span
              className="references-toggle"
              aria-hidden="true"
            />

          </summary>

          <ol className="references-list">

            {references.map((reference) => (

              <li
                className="reference-item"
                key={reference.url}
              >

                <div className="reference-content">

                  <p className="reference-citation">
                    {reference.author}
                    {reference.author.endsWith(".")
                      ? " "
                      : ". "}
                    ({reference.date}).{" "}

                    <cite>
                      {reference.title}
                    </cite>
                    .{" "}

                    {reference.publisher &&
                      `${reference.publisher}. `}
                  </p>

                  <a
                    href={reference.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="reference-link"
                  >
                    {reference.url}
                  </a>

                </div>

              </li>

            ))}

          </ol>

        </details>

      </div>
    </section>
  );
}

export default References;