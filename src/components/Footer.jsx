import Icon from './Icon.jsx'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="site-container footer-inner" data-reveal>
        <div className="footer-identity">
          <a aria-label="Prathmesh Pawar home" className="brand footer-brand" href="#home">
            <span aria-hidden="true" className="brand-monogram">P</span>
            <span className="brand-name">Prathmesh <span>Pawar</span></span>
          </a>
          <p>Full Stack Developer</p>
        </div>
        <div className="footer-socials">
          <a aria-label="GitHub profile (update with your profile URL)" href="https://github.com/" rel="noreferrer" target="_blank">
            <Icon name="github" size={17} /> GitHub
          </a>
          <a aria-label="LinkedIn profile (update with your profile URL)" href="https://www.linkedin.com/" rel="noreferrer" target="_blank">
            <Icon name="linkedin" size={17} /> LinkedIn
          </a>
        </div>
        <div className="footer-meta">
          <span className="footer-copyright">© {new Date().getFullYear()} Prathmesh Pawar</span>
          <a className="back-to-top" href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
