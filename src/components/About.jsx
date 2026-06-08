function About() {
  return (
    <section className="about-section reveal">
      <h2>More About Me</h2>

      <div className="about-content">
        <div className="about-card">
         <h3>Education</h3>

<p className="education-text">
  <b>Bachelor of Technology (B.Tech) in Computer Science & Engineering</b>
  
  <br />
  Built a strong foundation in software development, data structures,
  databases, machine learning, and data engineering through academic
  coursework, projects, and internships.
</p>
<span className="college-name">
    Kalinga Institute of Industrial Technology (KIIT), Bhubaneswar
  </span>
  <span>Grade : 8.77</span>
        </div>

        <div className="about-card">
          <h3>Experience</h3>

         <ul className="experience-list">
  <li>
    Data Engineer Intern —
    <span className="company-name">Infosys</span>
  </li>

  <li>
    Software Development Intern —
    <span className="company-name">Bluestock</span>
  </li>

  <li>
    .NET Digital Nurture Intern —
    <span className="company-name">Cognizant</span>
  </li>

  <li>
    Sales & Marketing Intern —
    <span className="company-name">HighRadius</span>
  </li>

  <li>
    AI & ML Intern —
    <span className="company-name">Krutanic Solutions</span>
  </li>
</ul>
        </div>

        <div className="about-card">
          <h3>Career Goal</h3>
<p class="Career">
  • Build scalable and efficient data pipelines for
  processing large-scale datasets.
  <br /><br />

  • Transform raw data into meaningful insights that
  support business decision-making.
  <br /><br />

  • Continuously expand my expertise in Big Data,
  Cloud Computing, and Artificial Intelligence.
  <br /><br />

  • Contribute to innovative, data-driven solutions
  that create real-world impact.
</p>
        </div>
      </div>
    </section>
  );
}

export default About;