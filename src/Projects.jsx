import "./Projects.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import Projects from "./Data/projects";

export default function ProjectPage() {
  const featuredProjects = [
    Projects.find((project) => project.name === "CosmiqAI"),
    Projects.find((project) => project.name === "Poshaak – E-Commerce"),
    Projects.find((project) => project.name === "SSCTUP"),
  ].filter(Boolean);
  const remainingProjects = Projects.filter((project) => !featuredProjects.includes(project));

  return (
    <section className="projectsSection" id="projects">
      <div className="container">
        <div className="projectsHeader">
          <div className="sectionHeading">
            <span>SELECTED WORK</span>
            <h2>Featured Projects</h2>
          </div>
          <p>Full-stack platforms, AI-assisted tools, and interactive web applications built from architecture to deployment.</p>
        </div>
        <div className="projectList">
          {featuredProjects.map((project, index) => (
            <article className={`featuredProject ${index === 0 ? "featuredWide" : ""}`} key={project.id}>
              <div className="projectImage"><img src={project.image} alt={`${project.name} interface preview`} /></div>
              <div className="projectInfo">
                <div className="projectKicker">{index === 0 ? "FEATURED CASE STUDY" : index === 1 ? "AI · FULL STACK" : "MARKETPLACE APP"} <span>{index === 0 ? "AI · Full Stack" : index === 1 ? "MERN · JWT" : "MERN · JavaScript"}</span></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="projectTags">{project.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                <div className="projectLinks">
                  <a href={project.link} target="_blank" rel="noreferrer">Live Demo <FontAwesomeIcon icon={faUpRightFromSquare} /></a>
                  <a href="https://github.com/rohitshukla-bhagat" target="_blank" rel="noreferrer">GitHub <span>‹/›</span></a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="projectGrid">
          {remainingProjects.map((project) => (
            <article className="projectCard" key={project.id}>
              <div className="projectImage"><img src={project.image} alt={`${project.name} interface preview`} /></div>
              <div className="projectInfo">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="projectTags">{project.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                <div className="projectLinks">
                  <a href={project.link} target="_blank" rel="noreferrer">Live Demo <FontAwesomeIcon icon={faUpRightFromSquare} /></a>
                  <a href="https://github.com/rohitshukla-bhagat" target="_blank" rel="noreferrer">GitHub <span>‹/›</span></a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
