import { useEffect, useState } from "react";
import { FaHome, FaUser, FaFolder, FaEnvelope } from "react-icons/fa";

function FloatingNav() {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setCollapsed(true);
      } else {
        setCollapsed(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`floating-nav ${
        collapsed ? "collapsed" : ""
      }`}
    >
      <a href="#home"><FaHome /></a>
      <a href="#about"><FaUser /></a>
      <a href="#projects"><FaFolder /></a>
      <a href="#contact"><FaEnvelope /></a>
    </div>
  );
}

export default FloatingNav;