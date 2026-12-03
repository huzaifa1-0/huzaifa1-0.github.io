const questions = [
  { q: 'What are you open to?', a: 'AI engineering roles and projects.' },
  { q: 'Which technologies do you work with most?', a: 'Python, FastAPI and Django, with LangChain and vector stores (FAISS, Pinecone, ChromaDB) for retrieval, and TensorFlow and OpenCV for computer vision.' },
  { q: 'How do you reduce hallucinated answers?', a: 'Prompts restrict the model to the passages it retrieved, which cuts hallucinated answers and lets a reader check the source.' },
  { q: 'Can you work with data that cannot leave the machine?', a: 'Yes. I have run small open-source models such as Phi-2 locally, so client code was never sent to a third-party API.' },
  { q: 'Where are you based?', a: 'Lahore, Pakistan.' },
];

export default function Faq() {
  return (
    <section className="section" id="faq">
      <div className="wrap faq">
        <div>
          <p className="head__label">07 / FAQ</p>
          <h2 className="head__title">Common questions before we start.</h2>
        </div>
        <div>
          {questions.map((item, i) => (
            <details key={item.q} name="faq" open={i === 0}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
