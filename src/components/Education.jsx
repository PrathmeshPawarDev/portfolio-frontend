import './Education.css'

const education = [
  {
    period: '2023 — 2026',
    degree: 'Bachelor of Science in Computer Science',
    institution: 'Tuljaram Chaturchand College, Baramati',
    detail: 'Focused on computer science fundamentals, software development, problem-solving, Data Structures & Algorithms, Java programming, database management and web technologies.',
  },
  {
    period: '2026 — 2028',
    degree: 'Master of Science in Computer Science',
    institution: 'Fergusson College Pune',
  },
]

function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="site-container education-layout">
        <div className="section-heading education-heading">
          <span className="eyebrow">Learning path / 05</span>
          <h2 className="section-title">Foundations for a career in software.</h2>
          <p className="section-description">
            Computer science study alongside a continued interest in building
            useful, well-considered software.
          </p>
        </div>
        <div className="education-timeline">
          {education.map((item) => (
            <article className="education-item glass-panel" data-reveal key={item.degree}>
              <span className="education-period">{item.period}</span>
              <div className="education-copy">
                <h3>{item.degree}</h3>
                <p className="education-institution">{item.institution}</p>
                {item.detail && <p className="education-detail">{item.detail}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
