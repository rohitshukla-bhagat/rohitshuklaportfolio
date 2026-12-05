import "./Skills.css";
export default function SkillsPage() {
  const skillGroups = [
    { title: "Frontend", span: "skillWide", items: [["HTML","</>"],["CSS","{}"],["JavaScript","JS"],["ReactJS","⚛"],["Tailwind CSS","~"],["Bootstrap","B"],["Material UI","M"]] },
    { title: "Backend", span: "skillWide", items: [["NodeJS","N"],["ExpressJS","EX"],["RESTful APIs","API"],["EJS","E"]] },
    { title: "Languages", span: "skillLanguages", items: [["C","C"],["Python","PY"],["JavaScript","JS"],["TypeScript","TS"]] },
    { title: "Database", span: "skillDatabase", items: [["MongoDB","DB"],["MySQL","DB"]] },
    { title: "Developer Tools", span: "skillTools", items: [["Git","G"],["GitHub","GH"],["VS Code","VS"],["Netlify","N"],["Copilot","AI"],["Postman","P"],["Render","R"],["Railway","RY"]] },
  ];

  return (
    <section className="skillsSection" id="skills">
      <div className="container">
        <div className="sectionHeading">
          <span>TECHNICAL STACK</span>
          <h2>Skills &amp; Technologies</h2>
        </div>
        <div className="skillsGrid">
          {skillGroups.map((group) => (
            <article className={`skillCard ${group.span}`} key={group.title}>
              <div className="skillCardHead"><h3>{group.title}</h3><span>⌘</span></div>
              <div className="skillItems">
                {group.items.map(([name, mark]) => (
                  <div key={name}><span className="skillMark">{mark}</span><span>{name}</span></div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
