import React from "react";
import { renderToString } from "react-dom/server";
import App, { faqs } from "./App.jsx";

// Usado só no build: gera o HTML da página para o Google e as IAs
// lerem o conteúdo sem precisar rodar o JavaScript.
export function render() {
  return renderToString(<App />);
}

export { faqs };
