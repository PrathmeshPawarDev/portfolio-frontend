import profileImage from '../assets/profile.jpg'
import './About.css'

const highlights = [
  { title: 'Thoughtful engineering', text: 'Readable, maintainable code built around real needs.' },
  { title: 'End-to-end thinking', text: 'A practical view across interfaces, APIs, and data.' },
]

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="site-container about-layout">
        <div className="about-visual" data-reveal>
          <div className="about-portrait-frame glass-panel">
            <img alt="Prathmesh Pawar, Full Stack Developer" src={profileImage} />
            <span className="about-frame-index">PP / 01</span>
          </div>
          <div className="about-float-card about-focus-card glass-panel">
            <span className="about-card-label">Current focus</span>
            <strong>Java <i /> React</strong>
          </div>
          <div className="about-float-card about-learning-card glass-panel">
            <span className="about-card-orbit" />
            <span><strong>Curious by default</strong><small>Learning through building</small></span>
          </div>
        </div>
        <div className="about-copy" data-reveal>
          <div className="section-heading about-heading">
            <span className="eyebrow">About / 02</span>
            <h2 className="section-title">Curiosity is part of the craft.</h2>
          </div>
          <p>
            I&apos;m Prathmesh, a developer who enjoys taking an idea and shaping
            it into something useful, intuitive, and reliable. I care about how
            an experience feels just as much as how it works under the hood.
          </p>
          <p>
            My interests span modern frontend development, backend systems, and
            the details that connect them. I&apos;m always learning, asking better
            questions, and looking for ways to make the next build a little better.
          </p>
          <div className="about-principles">
            {highlights.map((highlight, index) => (
              <article className="about-principle" key={highlight.title}>
                <span className="principle-index">0{index + 1}</span>
                <div>
                  <h3>{highlight.title}</h3>
                  <p>{highlight.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
