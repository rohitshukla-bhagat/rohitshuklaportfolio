import "./Experience.css";
export default function ExperiencePage() {
  return (
    <section className="experienceSection" id="experience">
      <div className="container">
        <div className="sectionHeading">
          <span>WORK EXPERIENCE</span>
          <h2>Industry Experience</h2>
        </div>
        <div className="experienceList">
          <article className="experienceCard">
            <div className="experienceMeta">
              <div className="experienceRole"><span className="companyMark">BF</span><div><h3>SDE Intern</h3><p>Bluestock Fintech</p></div></div>
              <time>1 June 2025 – 31 July 2025</time>
            </div>
            <div className="experienceDetails">
              <p>Worked on production web applications including an IPO Web Application and Machine Learning Company Analysis using the MERN stack (NodeJS, MongoDB, ExpressJS, ReactJS, JavaScript, CSS, and HTML). Strengthened full-stack engineering fundamentals while learning stock market domain workflows and backend ML integration logic.</p>
              <div className="tagRow">{["NodeJS","ExpressJS","MongoDB","ReactJS","JavaScript","CSS","HTML"].map((item) => <span key={item}>{item}</span>)}</div>
            </div>
          </article>
          <article className="experienceCard">
            <div className="experienceMeta">
              <div className="experienceRole"><span className="companyMark">ST</span><div><h3>Frontend Developer Intern</h3><p>Softapper Tech Solutions</p></div></div>
              <time>1 May 2024 – 30 May 2024</time>
            </div>
            <div className="experienceDetails">
              <p>Developed two interactive frontend applications using core HTML, CSS, and JavaScript: a full-featured To-Do List application supporting add, edit, mark-as-done, and delete workflows, and a Basic Calculator supporting arithmetic operations including addition, subtraction, multiplication, division, and modulus.</p>
              <div className="tagRow">{["HTML","CSS","JavaScript"].map((item) => <span key={item}>{item}</span>)}</div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
