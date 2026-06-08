import SidebarLeft from "./components/SidebarLeft";
import MainCard from "./components/MainCard";
import SidebarRight from "./components/SidebarRight";
import FloatingNav from "./components/FloatingNav";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";


function App() {
  return (
    <>
    

      <div className="app-container">
        <SidebarLeft />
        <MainCard />
        <SidebarRight />
        <FloatingNav />
      </div>

      <Projects />

      <Certifications />

      <About />

      <Contact />

      <Footer />
    </>
  );
}

export default App;