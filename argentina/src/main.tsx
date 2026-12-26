import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/schibsted-grotesk/wght.css";
import "@fontsource/unna/latin-400.css";
import "@fontsource/cinzel/latin-600.css";
import "@fontsource/eb-garamond/latin-400.css";
import "@fontsource/eb-garamond/latin-400-italic.css";
import "@fontsource/eb-garamond/latin-600.css";
import "./styles.css";
import "./themes.css";
import { startStyle } from "./lib/style";
import App from "./App";
import { StoreProvider } from "./lib/store";
import { UpdatePrompt } from "../../src/components/UpdatePrompt";

startStyle();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <StoreProvider>
      <App />
      <UpdatePrompt />
    </StoreProvider>
  </StrictMode>,
);
