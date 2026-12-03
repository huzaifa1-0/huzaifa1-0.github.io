const columns = [
  {
    title: 'Projects',
    links: [
      ['eMCP Nexus', 'https://github.com/huzaifa1-0/eMCP-Nexus'],
      ['Presence.AI', 'https://github.com/huzaifa1-0/Face-Recognition-Using-VGG'],
      ['LegalSense', 'https://github.com/huzaifa1-0/LEGALSENSE'],
      ['AI GitHub Auditor', 'https://github.com/huzaifa1-0/AI-Github-Auditor'],
    ],
  },
  {
    title: 'Explore',
    links: [['Services', '#services'], ['Work', '#work'], ['About', '#about'], ['FAQ', '#faq']],
  },
  {
    title: 'Connect',
    links: [
      ['Email', 'mailto:huzaifaras10@gmail.com'],
      ['LinkedIn', 'https://linkedin.com/in/huzaifarashid1'],
      ['GitHub', 'https://github.com/huzaifa1-0'],
      ['Kaggle', 'https://www.kaggle.com/huzaifa10'],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <p className="footer__name">Huzaifa Rashid</p>
            <p>AI Engineer building LLM, RAG and computer vision systems.</p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h2>{col.title}</h2>
              <ul>
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="footer__legal">© 2026 Huzaifa Rashid</p>
      </div>
      <p className="footer__giant" aria-hidden="true">Huzaifa</p>
    </footer>
  );
}
