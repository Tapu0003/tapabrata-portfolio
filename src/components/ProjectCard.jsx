function ProjectCard({ project, onClick }) {
  return (
    <div
      className="project-card"
      onClick={() => {
        console.log("Clicked:", project.title);
        onClick();
      }}
    >
      <img
        src={project.image}
        alt={project.title}
      />

      <div className="project-overlay">
        <h3>{project.title}</h3>
        <p>{project.tech}</p>
      </div>
    </div>
  );
}

export default ProjectCard;