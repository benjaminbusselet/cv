import React, { createContext, useContext, useEffect, useState } from "react";

export const LANGS = ["fr", "en"];
const STORAGE_KEY = "cv-lang";

// Interface texts (the resume content lives in data/resumeData.js).
const ui = {
  nav: {
    presentation: { fr: "Présentation", en: "About" },
    competences: { fr: "Compétences", en: "Skills" },
    projets: { fr: "Projets", en: "Projects" },
    parcours: { fr: "Parcours", en: "Background" },
    contact: { fr: "Contact", en: "Contact" },
  },
  heroCta: { fr: "Voir mes projets", en: "See my projects" },
  heroCv: { fr: "Voir le CV", en: "View my CV" },
  softSkills: { fr: "Savoir-être", en: "Soft skills" },
  skillsIntro: {
    fr: "Ce que j'utilise au quotidien, et ce que j'apprends encore.",
    en: "What I use every day, and what I'm still learning.",
  },
  projectsIntro: {
    fr: "Chaque projet raconté du besoin au résultat.",
    en: "Each project told from need to outcome.",
  },
  otherProjects: { fr: "Projets de formation", en: "Training projects" },
  readCase: { fr: "Lire l'étude de cas", en: "Read the case study" },
  experiences: { fr: "Expériences", en: "Experience" },
  education: { fr: "Formations", en: "Education" },
  contactIntro: {
    fr: "Un poste, une question ou un projet ? Écrivez-moi ou appelez-moi.",
    en: "A role, a question or a project? Email or call me.",
  },
  caseSections: {
    context: { fr: "Contexte", en: "Context" },
    goal: { fr: "Objectif", en: "Goal" },
    actions: { fr: "Ce que j'ai fait", en: "What I did" },
    role: { fr: "Mon rôle", en: "My role" },
    result: { fr: "Résultat", en: "Outcome" },
  },
  visitSite: { fr: "Voir le site", en: "Visit the website" },
  viewCode: { fr: "Voir le code", en: "View the code" },
  back: { fr: "Retour aux projets", en: "Back to projects" },
  nextCase: { fr: "Projet suivant", en: "Next project" },
  cvTitle: { fr: "Mon CV", en: "My CV" },
  download: { fr: "Télécharger le PDF", en: "Download the PDF" },
  openTab: { fr: "Ouvrir dans un nouvel onglet", en: "Open in a new tab" },
  menu: { fr: "Menu", en: "Menu" },
  themeLight: { fr: "Passer en mode clair", en: "Switch to light mode" },
  themeDark: { fr: "Passer en mode sombre", en: "Switch to dark mode" },
  rights: { fr: "Tous droits réservés.", en: "All rights reserved." },
};

// Returns the translation of a { fr, en } text, or the text as it is
// if it is the same in every language.
export const tr = (value, lang) =>
  value && typeof value === "object" && !Array.isArray(value) ? value[lang] ?? value.fr : value;

const LangContext = createContext(null);

function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch {
    // Storage unavailable (private browsing): fall back to the browser language.
  }
  // Prerendering (Node, no browser): French by default.
  if (typeof navigator === "undefined") return "fr";
  return navigator.language?.startsWith("fr") ? "fr" : "en";
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Preference not remembered, without consequence.
    }
  }, [lang]);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

// t("nav.contact") → interface text; t(object) → translation of a
// piece of data; a string that is not a key (proper noun, date) is
// returned as it is.
export function useLang() {
  const { lang, setLang } = useContext(LangContext);
  const t = (keyOrValue) =>
    typeof keyOrValue === "string"
      ? tr(keyOrValue.split(".").reduce((node, key) => node?.[key], ui), lang) ?? keyOrValue
      : tr(keyOrValue, lang);
  return { lang, setLang, t };
}
