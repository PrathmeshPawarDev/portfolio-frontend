import Icon from './Icon.jsx'
import './Projects.css'

const projects = [
  {
    number: '01',
    title: 'Taskflow',
    description: 'A focused task management experience to organize projects, priorities, and the next step.',
    technologies: ['React', 'JavaScript', 'CSS'],
    github: null,
    demo: null,
  },
  {
    number: '02',
    title: 'Devfolio',
    description: 'A clean developer portfolio concept designed to make work, skills, and story easy to explore.',
    technologies: ['React', 'Vite', 'Responsive UI'],
    github: null,
    demo: null,
  },
  {
    number: '03',
    title: 'ShopSphere',
    description: 'An online storefront concept with thoughtful product discovery and a straightforward checkout flow.',
    technologies: ['Java', 'Spring Boot', 'MySQL'],
    github: null,
    demo: null,
  },
]

function updateCardTilt(event) {
  if (
    event.pointerType !== 'mouse' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return
  }

  const bounds = event.currentTarget.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width - 0.5
  const y = (event.clientY - bounds.top) / bounds.height - 0.5
  event.currentTarget.style.setProperty('--card-rotate-x', `${y * -5}deg`)
  event.currentTarget.style.setProperty('--card-rotate-y', `${x * 6}deg`)
}

function resetCardTilt(event) {
  event.currentTarget.style.setProperty('--card-rotate-x', '0deg')
  event.currentTarget.style.setProperty('--card-rotate-y', '0deg')
}

function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="site-container">
        <div className="projects-heading-row">
          <div className="section-heading">
            <span className="eyebrow">Selected work / 04</span>
            <h2 className="section-title">Ideas shaped into useful software.</h2>
            <p className="section-description">
              A selection of concepts and builds spanning interfaces, systems,
              and the details that connect them.
            </p>
          </div>
          <a className="text-link projects-all-link" href="https://github.com/" rel="noreferrer" target="_blank">
            Find me on GitHub <Icon name="arrowUpRight" size={16} />
          </a>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article
              className={`project-card glass-panel${index === 0 ? ' project-card-featured' : ''}`}
              data-reveal
              key={project.number}
              onPointerLeave={resetCardTilt}
              onPointerMove={updateCardTilt}
            >
              <div
                aria-label={`Abstract interface preview for ${project.title}`}
                role="img"
                className={`project-preview project-preview-${project.number}`}
              >
                <span className="project-preview-index">{project.number}</span>
                <div className="project-preview-art">
                  <span className="project-art-block" />
                  <span className="project-art-lines">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="project-art-accent" />
                </div>
                <span className="project-preview-label">Preview / {project.number}</span>
              </div>
              <div className="project-card-content">
                <span className="project-card-index">0{index + 1} / Selected project</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="project-tags">
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
                {(project.github || project.demo) && (
                  <div className="project-links">
                    {project.github && (
                      <a href={project.github} rel="noreferrer" target="_blank">
                        Repository <Icon name="arrowUpRight" size={14} />
                      </a>
                    )}
                    {project.demo && (
                      <a href={project.demo} rel="noreferrer" target="_blank">
                        Live demo <Icon name="arrowUpRight" size={14} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
