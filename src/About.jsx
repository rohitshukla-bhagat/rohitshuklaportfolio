import "./About.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown, faDownload } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";

export default function AboutPage() {
  return (
    <main id="top">
      <section className="heroSection">
        <div className="container heroGrid">
          <div className="heroCopy">
            <div className="statusPill"><span />Full Stack Software Developer</div>
            <h1>Rohit Shukla</h1>
            <p className="heroRole">MERN Stack · TypeScript · REST APIs · AI-Powered Applications</p>
            <p className="heroText">
              I build responsive interfaces, secure REST APIs, and AI-powered web applications.
              With hands-on experience across the MERN stack, TypeScript, and Generative AI,
              my work focuses on turning complex product requirements into reliable, user-centric software.
            </p>
            <div className="heroActions">
              <a className="primaryButton" href="#projects">View Projects <FontAwesomeIcon icon={faArrowDown} /></a>
              <a className="secondaryButton" href="/ResumeRohitShukla.pdf" download>
                <FontAwesomeIcon icon={faDownload} /> Download Resume
              </a>
              <div className="socialButtons">
                <a href="https://github.com/rohitshukla-bhagat" target="_blank" rel="noreferrer"><FontAwesomeIcon icon={faGithub} /> GitHub</a>
                <a href="https://www.linkedin.com/in/rohitshuklabhagat/" target="_blank" rel="noreferrer"><FontAwesomeIcon icon={faLinkedin} /> LinkedIn</a>
              </div>
            </div>
          </div>
          <div className="portraitFrame">
            <div className="portraitInner"><img src="/persional.png" alt="Rohit Shukla — Full Stack Software Developer" /></div>
            <div className="portraitMeta"><span>Lucknow, India</span><span>B.Voc Software Dev · 2023–2026</span></div>
          </div>
        </div>
      </section>

      <section className="overviewSection" id="about">
        <div className="container overviewGrid">
          <div className="sectionHeading compactHeading">
            <span>OVERVIEW</span>
            <h2>Engineering across the full stack.</h2>
          </div>
          <div className="overviewCards">
            <article><span className="overviewIcon">◈</span><h3>MERN &amp; TypeScript</h3><p>End-to-end web architecture with ReactJS, NodeJS, ExpressJS, MongoDB, and strongly typed TypeScript interfaces.</p></article>
            <article><span className="overviewIcon">✦</span><h3>AI-Powered Apps</h3><p>Integrating Gemini APIs, Google OAuth, and external telemetry feeds into practical products like CosmiqAI.</p></article>
            <article><span className="overviewIcon">⌁</span><h3>Production Internships</h3><p>Applied industry experience as an SDE Intern at Bluestock Fintech and Frontend Developer Intern at Softapper Tech Solutions.</p></article>
          </div>
        </div>
      </section>
    </main>
  );
}
