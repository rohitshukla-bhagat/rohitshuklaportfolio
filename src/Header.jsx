import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark, faDownload } from "@fortawesome/free-solid-svg-icons";
import "./Header.css";

export default function Navbar() {
  const [showMenu, setShowMenu] = useState(false);
  const [showResume, setShowResume] = useState(false);

  useEffect(() => {
    document.body.style.overflow = showResume ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [showResume]);

  return (
    <>
      <header className="siteHeader">
        <div className="headerInner">
          <a href="#top" className="brand" aria-label="Rohit Shukla home">
            <span className="brandMark">RS</span>
            <span>Rohit Shukla</span>
          </a>
          <nav className="desktopNav" aria-label="Primary">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="headerActions">
            <button className="resumeButton" type="button" onClick={() => setShowResume(true)}>
              <FontAwesomeIcon icon={faDownload} />
              <span>Resume</span>
            </button>
            <button
              className="menuButton"
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={showMenu}
              onClick={() => setShowMenu((value) => !value)}
            >
              <FontAwesomeIcon icon={showMenu ? faXmark : faBars} />
            </button>
          </div>
        </div>
        {showMenu && (
          <nav className="mobileNav" aria-label="Mobile">
            {[
              ["About", "#about"],
              ["Experience", "#experience"],
              ["Projects", "#projects"],
              ["Skills", "#skills"],
              ["Education", "#education"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a key={href} href={href} onClick={() => setShowMenu(false)}>{label}</a>
            ))}
          </nav>
        )}
      </header>

      {showResume && (
        <div className="resumeModal" role="dialog" aria-modal="true" aria-labelledby="resume-title" onMouseDown={() => setShowResume(false)}>
          <div className="resumeModalCard" onMouseDown={(event) => event.stopPropagation()}>
            <div className="resumeModalHead">
              <div>
                <h2 id="resume-title">Rohit Shukla — Resume Summary</h2>
                <p>Full Stack Software Developer · MERN Stack · TypeScript · Gen AI</p>
              </div>
              <button type="button" aria-label="Close resume modal" onClick={() => setShowResume(false)}><FontAwesomeIcon icon={faXmark} /></button>
            </div>
            <div className="resumeModalBody">
              <div>
                <h3>Experience</h3>
                <p><strong>SDE Intern, Bluestock Fintech</strong> (1 June 2025 – 31 July 2025) — IPO Web Application and ML Company Analysis with the MERN stack.</p>
                <p><strong>Frontend Developer Intern, Softapper Tech Solutions</strong> (1 May 2024 – 30 May 2024) — Interactive To-Do List and Calculator apps.</p>
              </div>
              <div>
                <h3>Education</h3>
                <p><strong>B.Voc (Software Development)</strong>, School of Management Sciences Lucknow (2023 – 2026) · CGPA 7.9</p>
              </div>
              <div>
                <h3>Certification</h3>
                <p><strong>Google Cloud Gen AI Academy</strong> — Completion Certificate (June 28, 2025 · ID: 2025H2S04GENAI-A01198)</p>
              </div>
            </div>
            <div className="resumeModalActions">
              <button type="button" className="secondaryButton" onClick={() => setShowResume(false)}>Close</button>
              <a className="primaryButton" href="/ResumeRohitShukla.pdf" download>
                <FontAwesomeIcon icon={faDownload} /> Download PDF
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
