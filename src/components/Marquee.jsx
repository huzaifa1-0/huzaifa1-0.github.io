const tools = [
  'Python', 'FastAPI', 'Django', 'LangChain', 'FAISS', 'Pinecone', 'ChromaDB', 'TensorFlow', 'OpenCV', 'Hugging Face', 'scikit-learn', 'Docker',
];

export default function Marquee() {
  return (
    <section className="marquee" aria-label="Tools I build with">
      <p className="head__label">02 / Tools I build with</p>
      <div className="marquee__view">
        <div className="marquee__track">
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined} className={copy ? 'is-copy' : undefined}>
              {tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
