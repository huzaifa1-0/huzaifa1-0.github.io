import SectionHead from './SectionHead';

const capabilities = [
  {
    name: 'LLM applications and agents',
    tags: ['Agents', 'Prompting', 'Local LLMs'],
    text: 'Prompted and structured LLM features such as note drafting, text-to-query analytics, resume parsing and tool-using agents, including local open-source models when data cannot leave the machine.',
  },
  {
    name: 'Retrieval and semantic search',
    tags: ['RAG', 'FAISS', 'Embeddings'],
    text: 'RAG pipelines with document chunking, embeddings and vector stores (FAISS, ChromaDB, Pinecone), plus prompts that keep answers inside the retrieved text.',
  },
  {
    name: 'Computer vision',
    tags: ['OpenCV', 'TensorFlow', 'VGG'],
    text: 'Face recognition and medical image analysis with OpenCV, TensorFlow and VGG-based models, from live frame capture to matching and clinician review.',
  },
  {
    name: 'Speech and language',
    tags: ['Speech-to-text', 'NLP', 'Extraction'],
    text: 'Speech-to-text, text categorization and structured data extraction that turn audio and unstructured documents into clean records.',
  },
  {
    name: 'Deployment and APIs',
    tags: ['FastAPI', 'Docker', 'CI/CD'],
    text: 'FastAPI and Django services, Docker, CI/CD and event-driven automation that carry models out of notebooks and into products.',
  },
];

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="wrap">
        <SectionHead
          num="03"
          label="Services"
          title="What I"
          accent="Build"
          action={
            <a className="btn btn--primary" href="#contact">
              Work with me →
            </a>
          }
        >
          AI features from the model to the API: LLM apps, retrieval, vision, speech and deployment.
        </SectionHead>
        <ul className="cards">
          {capabilities.map((item) => (
            <li className="card" key={item.name}>
              <h3>{item.name}</h3>
              <p>{item.text}</p>
              <ul className="tags">
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
