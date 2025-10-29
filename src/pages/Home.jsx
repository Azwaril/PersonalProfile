import Navbar from "./components/Navbar";
import ProfileCard from "./components/ProfileCard";
import AboutSection from "./components/AboutSection";
import SkillSection from "./components/SkillSection";
import PortfolioSection from "../components/PortofolioSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="scroll-smooth">
      <Navbar />
      <section id="home" ><ProfileCard /></section>
      <section id="about" ><AboutSection /></section>
      <section id="skill" ><SkillSection /></section>
      <section id="portofolio" ><PortfolioSection /></section>
      <section id="contact" ><ContactSection /></section>
      <Footer />
    </div>
  );
}
