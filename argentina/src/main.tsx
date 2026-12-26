import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/sansita-swashed/wght.css";
import "@fontsource-variable/chivo/wght.css";
import "./styles.css";
import App from "./App";
import { StoreProvider } from "./lib/store";
import { UpdatePrompt } from "../../src/components/UpdatePrompt";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <StoreProvider>
      <App />
      <UpdatePrompt />
    </StoreProvider>
  </StrictMode>,
);
