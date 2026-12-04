import { lazy, Suspense } from 'react'
import Icon from './Icon.jsx'
import profileImage from '../assets/profile.jpg'
import './Hero.css'

const HeroScene = lazy(() => import('./HeroScene.jsx'))

function HeroSceneFallback() {
  return (
    <figure aria-label="Prathmesh Pawar profile portrait with technology orbit" className="hero-visual">
      <div aria-hidden="true" className="scene-fallback" />
      <div aria-hidden="true" className="hero-orbit hero-orbit-back" />
      <div aria-hidden="true" className="hero-orbit hero-orbit-front" />
      <span aria-hidden="true" className="tech-float tech-java">Java</span>
      <span aria-hidden="true" className="tech-float tech-react">React</span>
      <span aria-hidden="true" className="tech-float tech-spring">Spring Boot</span>
      <span aria-hidden="true" className="tech-float tech-mongo">MongoDB</span>
      <span aria-hidden="true" className="tech-float tech-cpp">C++</span>
      <div className="portrait-glass">
        <div className="portrait-edge">
          <img alt="Prathmesh Pawar" className="hero-portrait" src={profileImage} />
        </div>
        <div className="portrait-caption">
          <span className="portrait-status" />
          <span>Building across the stack</span>
        </div>
      </div>
      <figcaption className="scene-caption">A little structure. A lot of possibility.</figcaption>
    </figure>
  )
}

function Hero() {
  return (
    <section className="hero site-container" data-reveal id="home">
      <div className="hero-copy">
        <div className="hero-overline">
          <span className="hero-overline-mark" />
          <span>Creative developer / 01</span>
        </div>
        <h1>Prathmesh<br /><span>Pawar.</span></h1>
        <p className="hero-role">Full Stack Developer</p>
        <p className="hero-description">
          I build modern web applications and transform ideas into practical
          digital experiences using Java, Spring Boot, React and modern technologies.
        </p>
        <div className="hero-actions">
          <a className="button" href="#projects">
            Explore My Work <Icon name="arrowUpRight" size={17} />
          </a>
          <a className="button button-secondary" href="#contact">
            Contact Me
          </a>
        </div>
        <div className="hero-meta">
          <span className="availability">
            <span className="availability-dot" />
            Open to Opportunities
          </span>
          <span className="hero-meta-divider" />
          <a
            aria-label="GitHub profile (update with your profile URL)"
            className="hero-social-link"
            href="https://github.com/"
            rel="noreferrer"
            target="_blank"
          >
            <Icon name="github" size={17} /> GitHub
          </a>
          <a
            aria-label="LinkedIn profile (update with your profile URL)"
            className="hero-social-link"
            href="https://www.linkedin.com/"
            rel="noreferrer"
            target="_blank"
          >
            <Icon name="linkedin" size={17} /> LinkedIn
          </a>
          <a className="hero-resume-link" download href="/prathmesh-pawar-resume.txt">
            <Icon name="download" size={15} /> Download Resume
          </a>
        </div>
      </div>
      <Suspense fallback={<HeroSceneFallback />}>
        <HeroScene profileImage={profileImage} />
      </Suspense>
      <a aria-label="Scroll to About section" className="hero-scroll" href="#about">
        <span>Scroll to explore</span>
        <span aria-hidden="true" className="hero-scroll-line" />
      </a>
    </section>
  )
}

export default Hero
