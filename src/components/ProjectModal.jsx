function ProjectModal({ project, onClose }) {
  if (!project) return null;

  const handleClose = () => {
    const modal = document.querySelector(".project-modal");
    const backdrop = document.querySelector(".modal-backdrop");

    modal.classList.add("closing");
    backdrop.classList.add("closing");

    setTimeout(() => {
      onClose();
    }, 350);
  };

  return (
    <div
      className="modal-backdrop"
      onClick={handleClose}
    >
      <div
        className="project-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <h2>{project.title}</h2>

        <div className="detail-card">
          <strong>Tech Stack</strong>
          <p>{project.tech}</p>
        </div>

        <div className="detail-card">
          <strong>Description</strong>
          <p>{project.description}</p>
        </div>

        <div className="detail-card">
          <strong>Role</strong>
          <p>{project.role}</p>
        </div>

        <div className="detail-card">
          <strong>Tools Used</strong>
          <p>{project.tools}</p>
        </div>

        <div className="modal-actions">
          <button
            className="close-modal-btn"
            onClick={handleClose}
          >
            Close Project
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProjectModal;