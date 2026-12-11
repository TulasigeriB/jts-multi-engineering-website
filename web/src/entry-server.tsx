import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

/** Used at build time only: renders the page to static HTML for search engines and a fast first paint. */
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
