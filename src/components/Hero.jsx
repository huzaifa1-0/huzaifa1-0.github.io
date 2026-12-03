const resumeUrl = `${import.meta.env.BASE_URL}Huzaifa_Rashid_Resume.pdf`;

const facts = [
  { term: 'Based in', value: 'Lahore, Pakistan' },
  { term: 'Education', value: 'BS Computer Science, University of the Punjab' },
  { term: 'Focus', value: 'LLMs, RAG and computer vision' },
];

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="float float--left" aria-hidden="true">
        <strong>LLM and RAG systems</strong>
        <span>LangChain, FAISS, FastAPI</span>
      </div>
      <div className="float float--right" aria-hidden="true">
        <strong>Computer vision</strong>
        <span>OpenCV, TensorFlow, VGG</span>
      </div>

      <div className="wrap hero__inner">
        <p className="pill">Huzaifa Rashid, AI Engineer</p>
        <h1 className="hero__title">
          AI Engineering <em className="mark">Built for Production.</em>
        </h1>
        <p className="hero__text">
          I build LLM, RAG and computer vision systems that hold up in production. I turn messy real-world workflows into
          reliable AI features and spell out the trade-offs between accuracy, latency and data privacy.
        </p>
        <div className="actions actions--center">
          <a className="btn btn--primary" href="#work">
            View my work →
          </a>
          <a className="btn btn--ghost" href={resumeUrl} download="Huzaifa_Rashid_Resume.pdf">
            Download resume
          </a>
        </div>
        <p className="status">
          <span className="status__dot" aria-hidden="true" />
          Open to AI engineering roles
        </p>
        <dl className="facts">
          {facts.map((fact) => (
            <div key={fact.term}>
              <dt>{fact.term}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
