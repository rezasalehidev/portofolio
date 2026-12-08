import React from "react";
import ReactDOM from "react-dom";
import "./index.css";
import App from "./App";
import "aos/dist/aos.css";
import * as serviceWorker from "./serviceWorker";
import { ThemeProvider } from "./context/theme-context";
import { LocaleProvider } from "./context/locale-context";

const rootElement = document.getElementById("root");

if (rootElement) {
  ReactDOM.render(
    <React.StrictMode>
      <ThemeProvider>
        <LocaleProvider>
          <App />
        </LocaleProvider>
      </ThemeProvider>
    </React.StrictMode>,
    rootElement
  );
}

serviceWorker.unregister();
