import { useEffect } from "react";

import { CheckCircle, XCircle, AlertTriangle } from "lucide-react";
import { useAlert } from "./AlertContext";

export const AlertModal = () => {
  const { alert, closeAlert } = useAlert();

  // Auto close after 3s
  useEffect(() => {
    if (alert.isOpen) {
      const timer = setTimeout(closeAlert, 2000);
      return () => clearTimeout(timer);
    }
  }, [alert.isOpen, closeAlert]);

  if (!alert.isOpen) return null;

  const styles = {
    success: {
      bg: "bg-green-100",
      text: "text-green-800",
      border: "border-green-300",
      icon: <CheckCircle className="w-5 h-5 text-green-600" />,
    },
    error: {
      bg: "bg-red-100",
      text: "text-red-800",
      border: "border-red-300",
      icon: <XCircle className="w-5 h-5 text-red-600" />,
    },
    warning: {
      bg: "bg-yellow-100",
      text: "text-yellow-800",
      border: "border-yellow-300",
      icon: <AlertTriangle className="w-5 h-5 text-yellow-600" />,
    },
  };

  const { bg, text, border, icon } = styles[alert.type] || styles.warning;

  return (
    <div className="fixed top-4 right-4 z-50 animate-slide-in">
      <div
        className={`relative min-w-[280px] max-w-sm ${bg} ${border} ${text} border rounded-lg shadow-lg p-4 transition-all duration-300`}
      >
        {/* Close button */}
        <button
          onClick={closeAlert}
          className="absolute top-2 right-3 text-lg font-bold text-gray-600 hover:text-black"
        >
          &times;
        </button>

        {/* Icon and Message */}
        <div className="flex items-start space-x-3">
          <div className="mt-1">{icon}</div>
          <div>
            <p className="font-semibold capitalize">{alert.type}</p>
            <p className="text-sm mt-1">{alert.message}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
