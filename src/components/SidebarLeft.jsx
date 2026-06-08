function SidebarLeft() {
  return (
    <div className="card side-card sidebar-left">

      <h2>Tapabrata Das</h2>

      <p>Data Engineer | ML Enthusiast</p>

      <button
  className="download-btn"
  onClick={() => {
    const link = document.createElement("a");
    link.href = "/Resume.pdf";
    link.download = "Resume.pdf";
    link.click();
  }}
>
  Download CV
</button>

      <div className="skills-section">

        <h3>Skills</h3>

        <div className="skills-grid">
          <span>Java</span>
          <span>SQL</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>JS</span>
          <span>Power BI</span>
          <span>ML</span>
          <span>PySpark</span>
          <span>SEO</span>
          <span>Git</span>
          <span>MongoDB</span>
          <span>Unix</span>
          <span>Big Data</span>
          <span>Python</span>
          <span>Excel</span>
          <span>C/C#</span>
        </div>

      </div>

    </div>
  );
}

export default SidebarLeft;