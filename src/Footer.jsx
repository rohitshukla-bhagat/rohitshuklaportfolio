import "./Footer.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin, faXTwitter } from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
  return (
    <footer className="siteFooter">
      <div className="container footerInner">
        <div className="footerBrand"><span>RS</span><p>© 2026 Rohit Shukla. All right reserved.</p></div>
        <nav aria-label="Footer">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
        </nav>
        <div className="footerSocials">
          <a href="https://github.com/rohitshukla-bhagat" target="_blank" rel="noreferrer" aria-label="GitHub"><FontAwesomeIcon icon={faGithub} /></a>
          <a href="https://www.linkedin.com/in/rohitshuklabhagat/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FontAwesomeIcon icon={faLinkedin} /></a>
          <a href="https://x.com/Bhagatentertain" target="_blank" rel="noreferrer" aria-label="X"><FontAwesomeIcon icon={faXTwitter} /></a>
        </div>
      </div>
    </footer>
  );
}
