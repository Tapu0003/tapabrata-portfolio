function CertificateModal({
  certificate,
  onClose,
}) {
  if (!certificate) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
    >
      <div
        className="project-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <h2>{certificate.title}</h2>

        <img
          src={certificate.image}
          alt={certificate.title}
          className="certificate-preview"
        />

        <div className="detail-card">
          <strong>Organization</strong>
          <p>{certificate.company}</p>
        </div>

        <div className="detail-card">
          <strong>Skills Gained</strong>
          <p>{certificate.skills}</p>
        </div>

        <div className="modal-actions">
          <button
            className="close-modal-btn"
            onClick={onClose}
          >
            Close Certificate
          </button>
        </div>
      </div>
    </div>
  );
}

export default CertificateModal;