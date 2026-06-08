import { useEffect, useState } from "react";

function MainCard() {
  const roles = [
    "Data Engineer",
    "Java Developer",
    "ML Enthusiast",
    "Software Engineer",
  ];

  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="card main-card">

      {/* Profile Image */}
      <img
        src="/profile.jpeg"
        alt="Tapabrata"
        className="hero-image"
      />

      <div className="glass-panel">

        <h1>
          TAPABRATA
          <br />
          DAS
        </h1>
<h3 key={currentRole} className="role-text">
  {roles[currentRole]}
</h3>

        <span className="intern-badge">
          Infosys Winternship Intern
        </span>

        <div className="button-group">
          <button
  onClick={() =>
    document
      .getElementById("projects")
      ?.scrollIntoView({
        behavior: "smooth"
      })
  }
>
  Projects
</button>
         <button
  className="service-btn"
  onClick={() =>
    document
      .getElementById("certifications")
      .scrollIntoView({ behavior: "smooth" })
  }
>
  Certifications
</button>
        </div>

      </div>

    </div>
  );
}

export default MainCard;