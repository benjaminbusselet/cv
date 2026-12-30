import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { LangProvider } from "./i18n";

// Static rendering of the home page, injected into dist/index.html by
// scripts/prerender.mjs. The HashRouter has a single indexable URL.
export function render() {
  return renderToString(
    <LangProvider>
      <StaticRouter location="/">
        <App />
      </StaticRouter>
    </LangProvider>
  );
}
