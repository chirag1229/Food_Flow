// AlertContext.tsx
import { createContext, useContext, useState } from "react";

type AlertType = "success" | "error" | "warning";

interface AlertState {
  type: AlertType;
  message: string;
  isOpen: boolean;
}

interface AlertContextProps {
  alert: AlertState;
  showAlert: (type: AlertType, message: string) => void;
  closeAlert: () => void;
}

const AlertContext = createContext<AlertContextProps | undefined>(undefined);

export const AlertProvider = ({ children }: { children: React.ReactNode }) => {
  const [alert, setAlert] = useState<AlertState>({
    type: "success",
    message: "",
    isOpen: false,
  });

  const showAlert = (type: AlertType, message: string) => {
    setAlert({ type, message, isOpen: true });
  };

  const closeAlert = () => {
    setAlert((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <AlertContext.Provider value={{ alert, showAlert, closeAlert }}>
      {children}
    </AlertContext.Provider>
  );
};

export const useAlert = () => {
  const context = useContext(AlertContext);
  if (!context) throw new Error("useAlert must be used within AlertProvider");
  return context;
};
