import { useState } from 'react'
import ToolIcon from './ToolIcon.jsx'
import './Skills.css'

const skillGroups = [
  {
    category: 'Languages',
    skills: [
      { name: 'C', mark: 'C' },
      { name: 'C++', mark: 'C++' },
      { name: 'Java', mark: 'J' },
      { name: 'JavaScript', mark: 'JS' },
    ],
  },
  {
    category: 'Frontend',
    skills: [
      { name: 'HTML', mark: '5' },
      { name: 'CSS', mark: '#' },
      { name: 'React', mark: 'R' },
    ],
  },
  {
    category: 'Backend',
    skills: [{ name: 'Spring Boot', mark: 'S' }],
  },
  {
    category: 'Databases',
    skills: [
      { name: 'MySQL', mark: 'SQL' },
      { name: 'MongoDB', mark: 'M' },
    ],
  },
  {
    category: 'Tools',
    skills: [
      { name: 'Visual Studio Code', mark: 'VS', icon: 'vscode' },
      { name: 'IntelliJ IDEA', mark: 'IJ', icon: 'intellij' },
      { name: 'Git', mark: 'G', icon: 'git' },
      { name: 'GitHub', mark: 'GH', icon: 'github' },
      { name: 'MongoDB Compass', mark: 'MC', icon: 'compass' },
      { name: 'Postman', mark: 'P', icon: 'postman' },
    ],
  },
]

const allSkills = skillGroups.flatMap((group) => (
  group.skills.map((skill) => ({ ...skill, category: group.category }))
))
const filters = ['All', ...skillGroups.map((group) => group.category)]

function Skills() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedName, setSelectedName] = useState('Java')
  const selectedSkill = allSkills.find((skill) => skill.name === selectedName)
  const visibleSkills = allSkills.filter((skill) => (
    activeCategory === 'All' || skill.category === activeCategory
  ))

  function selectCategory(category) {
    setActiveCategory(category)
    if (category !== 'All' && selectedSkill?.category !== category) {
      const firstSkill = allSkills.find((skill) => skill.category === category)
      setSelectedName(firstSkill.name)
    }
  }

  return (
    <section className="section skills-section" id="skills">
      <div className="site-container">
        <div className="skills-intro">
          <div className="section-heading">
            <span className="eyebrow">Technology field / 03</span>
            <h2 className="section-title">Technologies and Tools I known.</h2>
          </div>
          <p className="section-description">
            A growing toolkit across interfaces, backend systems, data, and
            the everyday craft of building software.
          </p>
        </div>
        <div className="skills-universe glass-panel">
          <div aria-hidden="true" className="skills-universe-glow" />
          <div className="skills-controls">
            <div aria-label="Filter skills by category" className="skill-filters" role="group">
              {filters.map((category) => (
                <button
                  aria-pressed={activeCategory === category}
                  className={activeCategory === category ? 'is-active' : ''}
                  key={category}
                  onClick={() => selectCategory(category)}
                  type="button"
                >
                  {category}
                </button>
              ))}
            </div>
            <div aria-live="polite" className="selected-skill">
              <span className="selected-skill-overline">Selected node</span>
              <strong>{selectedSkill.name}</strong>
              <span>{selectedSkill.category}</span>
            </div>
          </div>
          <div className="skill-object-grid">
            {visibleSkills.map((skill, index) => (
              <button
                aria-pressed={selectedName === skill.name}
                className={`skill-object${selectedName === skill.name ? ' is-selected' : ''}`}
                key={skill.name}
                onClick={() => setSelectedName(skill.name)}
                style={{ '--node-index': index }}
                type="button"
              >
                <span className="skill-object-icon">
                  {skill.icon
                    ? <ToolIcon name={skill.icon} />
                    : <span>{skill.mark}</span>}
                </span>
                <span className="skill-object-name">{skill.name}</span>
                <span className="skill-object-category">{skill.category}</span>
              </button>
            ))}
          </div>
          <div className="universe-footer">
            <span><i /> No scores. Just tools I use and keep learning.</span>
            <span className="universe-coordinate">FIELD / 03—A</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
