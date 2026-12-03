import SectionHead from './SectionHead';

const principles = [
  {
    title: 'Ground every answer',
    text: 'Prompts restrict the model to the passages it retrieved, which cuts hallucinated answers and lets a reader check the source.',
    proof: 'LegalSense',
  },
  {
    title: 'Keep data where it belongs',
    text: 'Small open-source models run locally, so client code is never sent to a third-party API, and face recognition runs with local inference.',
    proof: 'GitHub Auditor with Phi-2, Presence.AI',
  },
  {
    title: 'Measure, then tune',
    text: 'Models are trained and evaluated until results are consistently reliable, and the trade-offs between accuracy, latency and privacy are explained to the team.',
    proof: 'Presence.AI at about 92% accuracy',
  },
  {
    title: 'Ship it as a service',
    text: 'Models go behind FastAPI endpoints in Docker containers, so other products can call them like any other API.',
    proof: 'eMCP Nexus deployment pipeline, resume-parsing API',
  },
];

export default function Approach() {
  return (
    <section className="section" id="approach">
      <div className="wrap">
        <SectionHead num="05" label="How I work" title="How I" accent="Work.">
          Four habits I bring to every AI feature.
        </SectionHead>
        <ol className="steps">
          {principles.map((item, i) => (
            <li key={item.title}>
              <span className="steps__num">0{i + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <p className="steps__proof">Seen in {item.proof}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
