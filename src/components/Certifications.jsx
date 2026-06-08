import { useState } from "react";
import certificates from "../data/certificates";
import CertificationCard from "./CertificationCard";
import CertificateModal from "./CertificateModal";

function Certifications() {
  const [selectedCertificate,
    setSelectedCertificate] =
    useState(null);

  return (
    <section
      id="certifications"
      className="projects-section reveal"
    >
      <h2>
    Certifications
      </h2>

      <div className="projects-grid">
        {certificates.map(
          (certificate) => (
            <CertificationCard
              key={certificate.id}
              certificate={certificate}
              onClick={
                setSelectedCertificate
              }
            />
          )
        )}
      </div>

      <CertificateModal
        certificate={
          selectedCertificate
        }
        onClose={() =>
          setSelectedCertificate(null)
        }
      />
    </section>
  );
}

export default Certifications;