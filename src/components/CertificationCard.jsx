function CertificationCard({ certificate, onClick }) {
  return (
    <div
      className="certificate-card"
      onClick={() => onClick(certificate)}
    >
      <img
        src={certificate.image}
        alt={certificate.title}
      />

      <div className="certificate-overlay">
        <h3>{certificate.company}</h3>
      </div>
    </div>
  );
}

export default CertificationCard;