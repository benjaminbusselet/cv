import React, { useEffect } from "react";
import Presentation from "./PresentationComponent";
import Skills from "./SkillsComponent";
import Projects from "./ProjectsComponent";
import Background from "./BackgroundComponent";
import Contact from "./ContactComponent";

// Long home page; `section` (given by the /competences,
// /projets... route) tells which section to scroll to the top.
export default function Home({ section }) {
  useEffect(() => {
    if (!section) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
  }, [section]);

  return (
    <>
      <Presentation />
      <Skills />
      <Projects />
      <Background />
      <Contact />
    </>
  );
}
