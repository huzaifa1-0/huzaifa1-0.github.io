import SectionHead from './SectionHead';

const groups = [
  { title: 'Programming', items: ['Python', 'JavaScript', 'C++'] },
  {
    title: 'LLMs and generative AI',
    items: [
      'LLM integration',
      'AI agents',
      'Local and open-source LLMs (Phi-2)',
      'Prompt engineering',
      'Structured data extraction',
      'Text-to-query',
      'Speech-to-text',
      'Text categorization',
      'NLP',
    ],
  },
  {
    title: 'RAG and vector search',
    items: ['RAG pipelines', 'LangChain', 'FAISS', 'Pinecone', 'ChromaDB', 'Embeddings', 'Document chunking', 'Semantic search'],
  },
  {
    title: 'ML and computer vision',
    items: ['scikit-learn', 'TensorFlow', 'Hugging Face', 'OpenCV', 'VGG', 'Medical image analysis', 'Face recognition', 'Model training and evaluation'],
  },
  {
    title: 'Backend and APIs',
    items: ['Django', 'FastAPI', 'RESTful APIs', 'GitHub API', 'API integration', 'Workflow automation', 'Event-driven automation'],
  },
  {
    title: 'Deployment and tools',
    items: ['Docker', 'Git', 'CI/CD', 'Model deployment', 'Static code analysis (Bandit, Pylint, ESLint)'],
  },
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <SectionHead num="06" label="Skills" title="The Stack I" accent="Reach For">
          Grouped by the job it does.
        </SectionHead>
        <dl className="skills">
          {groups.map((group) => (
            <div key={group.title}>
              <dt>{group.title}</dt>
              <dd>
                <ul className="tags">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
