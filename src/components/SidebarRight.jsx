function SidebarRight() {
  return (
    <div className="card side-card sidebar-right">

      <h2>About Me</h2>

      <p>
     I am passionate about transforming data into meaningful insights and building scalable solutions that drive better decisions. With a strong foundation in PySpark, SQL, Power BI, and Machine Learning, I enjoy working at the intersection of data and technology. As the world becomes increasingly data-driven, I aspire to contribute to building intelligent data platforms, optimizing large-scale data systems, and creating impactful solutions that help organizations unlock the full potential of their data.

      </p>

      <div className="social-icons">
        <span>💻</span>
        <span>📧</span>
        <span>🔗</span>
      </div>

      <button
  className="contact-btn"
  onClick={() =>
    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: "smooth" })
  }
>
  Contact Me
</button>

    </div>
  );
}

export default SidebarRight;