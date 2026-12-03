import SectionHead from './SectionHead';

const proof = [
  { value: '4', label: 'LLM and computer vision features built for production platforms' },
  { value: '~92%', label: 'face-recognition accuracy, with inference running locally' },
  { value: '0', label: 'lines of client code sent to third-party APIs during repository audits' },
];

export default function Glance() {
  return (
    <section className="section" id="glance">
      <div className="wrap">
        <SectionHead num="01" label="At a glance" title="Huzaifa at a" accent="Glance">
          I'm a Computer Science graduate from the University of the Punjab. I work across the whole path of an AI
          feature: choosing the model, grounding it in data, wrapping it in an API and shipping it.
        </SectionHead>
        <dl className="stats">
          {proof.map((item) => (
            <div className="stats__item" key={item.label}>
              <dt>{item.value}</dt>
              <dd>{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
