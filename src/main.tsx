import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import CategoryProvider from "./presentation/provider/category.provider.tsx";
import DatasetProvider from "./presentation/provider/dataset.provider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DatasetProvider>
      <CategoryProvider>
        <App />
      </CategoryProvider>
    </DatasetProvider>
  </StrictMode>
);
