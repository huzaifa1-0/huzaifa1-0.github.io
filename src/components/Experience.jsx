const roles = [
  {
    role: 'Associate Software Engineer (AI/ML)',
    org: 'The Dev Corporate (TDC)',
    meta: 'Mar 2026 to Nov 2026, Lahore, Pakistan',
    current: false,
    tags: ['LLMs', 'Speech-to-text', 'Computer vision', 'Structured extraction', 'Text-to-query'],
    points: [
      'Co-developed the AI layer of a cloud-based dental practice management platform for US healthcare providers, working with product and client-facing teams to turn clinical and front-office workflows into production LLM and computer vision features, and to explain model trade-offs such as accuracy, latency, and data privacy.',
      "Built an AI clinical-notes feature that transcribes appointment audio with speech-to-text and uses an LLM to draft structured SOAP-style notes grounded in the patient's history and treatment plan, paired with hands-free voice charting that converts spoken findings into structured chart entries and saves them to the patient record automatically.",
      'Developed a conversational analytics assistant that lets staff ask questions about their practice in plain English; an LLM translates each question into a validated data query and returns an interactive report or dashboard, replacing manual report building.',
      'Integrated AI-assisted X-ray analysis that runs computer vision models on dental radiographs to highlight potential findings for clinician review, and feeds those findings directly into charting and treatment planning.',
      'Built an LLM-powered resume-parsing service that uses prompt-based structured extraction to turn unstructured resumes into clean candidate profiles, exposed as a reusable API for an HR management platform.',
    ],
  },
  {
    role: 'AI Developer (Freelance)',
    org: 'AI GitHub Auditor, independent client project',
    meta: 'Freelance, remote',
    current: false,
    link: 'https://github.com/huzaifa1-0/AI-Github-Auditor',
    tags: ['GitHub API', 'Bandit', 'Pylint', 'ESLint', 'Phi-2'],
    points: [
      'Developed an AI-assisted repository auditing tool for an independent client, using the GitHub API to collect repository data and track project metrics so code health could be monitored over time.',
      'Automated static analysis with Bandit, Pylint, and ESLint to surface security vulnerabilities, bugs, and code-quality issues across Python and JavaScript codebases.',
      'Ran the Phi-2 small language model locally to convert raw analyzer output into plain-language audit summaries with prioritized recommendations, so client code never had to be sent to third-party APIs.',
    ],
  },
];

export default function Experience() {
  return (
    <section className="band" id="about">
      <div className="wrap">
        <div className="band__head">
          <p className="head__label">About me</p>
          <h2 className="head__title">
            The Person Behind <em className="underline">the Work</em>
          </h2>
          <p>
            Computer Science graduate based in Lahore, shipping AI features for real users and clients.
          </p>
        </div>
        <ol className="roles">
          {roles.map((item) => (
            <li className="role" key={item.role}>
              <p className="role__org">{item.org}</p>
              <h3>{item.role}</h3>
              <p className="role__meta">{item.meta}</p>
              <ul className="role__points">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <ul className="tags">
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              {item.link && (
                <a href={item.link} target="_blank" rel="noopener noreferrer">
                  View repository →
                </a>
              )}
            </li>
          ))}
          <li className="role">
            <p className="role__org">University of the Punjab</p>
            <h3>BS Computer Science</h3>
            <p className="role__meta">2022 to 2026, Lahore, Pakistan</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
