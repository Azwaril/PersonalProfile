// src/App.jsx
import React from "react";
import Navbar from "./components/Navbar";
import ProfileCard from "./components/ProfileCard";
import AboutSection from "./components/AboutSection";
import SkillSection from "./components/SkillSection";
import PortofolioSection from "./components/PortofolioSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import "./index.css";

const App = () => {
  return (
    <>
      <Navbar />
      <main > 
        <section id="home"><ProfileCard /></section>
        <section id="about"><AboutSection /></section>
        <section id="skill"><SkillSection /></section>
        <section id="portofolio"><PortofolioSection /></section>
        <section id="contact"><ContactSection /></section>
      </main>
      <Footer />
    </>
  );
};

export default App;
