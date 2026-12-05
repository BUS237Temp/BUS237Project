import Reveal from "./Reveal";

const methods = [
  {
    number: "1",
    title: "VISIBLE LABELS",
    points: [
      "EU AI Act (Aug 2026): deepfakes must be labelled",
      "Applies even with no intent to deceive",
      "Fines up to €15M or 3% of global revenue",
    ],
  },
  {
    number: "2",
    title: "HIDDEN MARKS",
    points: [
      "Google SynthID: invisible watermark added when content is created",
      "Meta: visible label + watermark + metadata",
      "Stays with the file even if the label is cropped out",
    ],
  },
  {
    number: "3",
    title: "C2PA TRACKING",
    points: [
      "Records where content came from, edits made and AI use",
      "Digitally signed: any tampering breaks the match",
      "Free, open standard any business can use",
    ],
  },
  {
    number: "!",
    title: "THE CATCH",
    points: [
      "Verified ≠ true: it shows the source, not the facts",
      "Waterloo researchers removed 79% of SynthID watermarks",
      "Only the EU has binding rules",
    ],
  },
];

function Verification() {
  return (
    <section
      className="verification-section"
      id="verification"
    >
      <div className="verification-container">

        {/* Main Heading */}

        <Reveal direction="up" className="verification-heading">

          <h2>How Companies Prove</h2>

          <h1>What's Real</h1>

          <p>
            Three ways businesses and regulators are
            racing to rebuild trust, and the catch
          </p>

        </Reveal>

        {/* Connected Cards */}

        <div className="verification-timeline">

          {methods.map((method, index) => (
            <Reveal
  className="verification-item"
  key={method.number}
  direction="up"
  delay={index * 120}
>
  <div className="verification-circle">
    {method.number}
  </div>

  <article className="verification-card">

    <h3>{method.title}</h3>

    <ul>
      {method.points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>

  </article>
</Reveal>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Verification;