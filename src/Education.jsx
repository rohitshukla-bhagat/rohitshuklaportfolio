import "./Experience.css";

export default function EducationPage() {
  return (
    <section className="educationSection" id="education">
      <div className="container educationInner">
        <div className="sectionHeading">
          <span>EDUCATION</span>
          <h2>Academic Background</h2>
        </div>
        <div className="educationGrid">
          <article>
            <div className="educationDates"><span>1 Aug 2023 – 1 Jul 2026</span><strong>CGPA 7.9</strong></div>
            <h3>B.Voc (Software Development)</h3>
            <p className="school">School Of Management Sciences Lucknow</p>
            <p>Affiliated with University of Lucknow. Coursework includes C, Python, Data Structures, Database Management Systems, Operating Systems, Software Engineering, DAA, and Cyber Security.</p>
          </article>
          <article>
            <div className="educationDates"><span>1 April 2022 – 30 Mar 2023</span><strong>Grade 78%</strong></div>
            <h3>Intermediate</h3>
            <p className="school">City Montessori Inter College Balrampur</p>
            <p>Completed Intermediate under the Uttar Pradesh Board with Physics, Chemistry, and Biology as core subjects.</p>
          </article>
          <article>
            <div className="educationDates"><span>1 April 2020 – 30 Mar 2021</span><strong>Grade 73%</strong></div>
            <h3>High School</h3>
            <p className="school">City Montessori Inter College Balrampur</p>
            <p>Completed High School education under the Uttar Pradesh Board studying Science and Arts.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
