import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./assets/components/AppRoutes";

createRoot(document.getElementById("root")!).render(
  <>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </>,
);
