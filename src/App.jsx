import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import ProjectPage from "./components/ProjectPage";
import CvPage from "./components/CvPage";

// Each section of the home page keeps its own route: navigation
// works with the HashRouter (no #id anchor possible) and links
// already shared (/presentation, /projets...) stay valid.
export const SECTIONS = ["presentation", "competences", "projets", "parcours", "contact"];

export default function App() {
  const location = useLocation();

  return (
    <>
      <Header />
      <main>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          {SECTIONS.map((id) => (
            <Route key={id} path={`/${id}`} element={<Home section={id} />} />
          ))}
          <Route path="/projet/:slug" element={<ProjectPage />} />
          <Route path="/cv" element={<CvPage />} />
          {/* Old routes kept so as not to break links
              already shared elsewhere (LinkedIn, bookmarks...). */}
          <Route path="/experiences" element={<Navigate to="/parcours" replace />} />
          <Route path="/formations" element={<Navigate to="/parcours" replace />} />
          <Route path="/devweb" element={<Navigate to="/competences" replace />} />
          <Route path="/autres" element={<Navigate to="/competences" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
