import { createRoot } from "react-dom/client";
import "./index.css";
import "swiper/swiper-bundle.css";
import "flatpickr/dist/flatpickr.css";
import App from "./App.tsx";
import { ThemeProvider } from "./context/ThemeContext.tsx";
import { AlertProvider } from "./context/AlertContext.tsx";
import { AlertModal } from "./context/UseAlert.tsx";
import { DashboardProvider } from "./context/DashboardContext.tsx";
import { AuthProvider } from "./context/AuthProvider.tsx";
import { AdminProvider } from "./context/AdminContext.tsx";

createRoot(document.getElementById("root")!).render(
  <ThemeProvider>
    <AlertProvider>
      <AuthProvider>
        <DashboardProvider>
          <AdminProvider>
            <App />
          </AdminProvider>
        </DashboardProvider>
      </AuthProvider>
      <AlertModal />
    </AlertProvider>
  </ThemeProvider>
);
