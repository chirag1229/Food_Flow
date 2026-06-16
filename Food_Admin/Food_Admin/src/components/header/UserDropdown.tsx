// UserDropdown.tsx
import { useRef, useState } from "react";
import { ChevronDown, LogOut, User2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAlert } from "../../context/AlertContext";
import { useAuth } from "../../context/AuthProvider";

export default function UserDropdown() {
  const { showAlert } = useAlert();
  const { imageurl } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Get restaurant name and email from localStorage
  const restoName = localStorage.getItem("restoName");
  const restoEmail = localStorage.getItem("restoEmail");

  const toggleDropdown = () => setIsOpen((prev) => !prev);

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      showAlert("success", "Logged out successfully!");
      localStorage.clear();
      setTimeout(() => {
        navigate("/signin");
      }, 1000);
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={toggleDropdown}
        className="flex items-center text-gray-700 dark:text-gray-400"
      >
        <span className="mr-3 overflow-hidden rounded-full">
          {imageurl ? (
            <img
              src={`https://restaurantmanagement-new.onrender.com${imageurl}`}
              alt="user"
              className="object-cover rounded-full w-10 h-10"
            />
          ) : (
            <User2 className="w-10 h-10 text-gray-500" />
          )}
        </span>
        <span className="block mr-1 font-medium text-sm">
          {restoName || "Guest"}
        </span>
        <ChevronDown
          className={`text-gray-500 dark:text-gray-400 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-60 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg z-50">
          <div className="p-4 border-b border-gray-100 dark:border-gray-700">
            <p className="font-medium text-sm text-gray-800 dark:text-gray-200">
              {restoName || "Guest"}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {restoEmail || "No email"}
            </p>
          </div>
          <ul className="py-2">
            <li>
              <Link
                to="/profile"
                className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                <User2 className="w-4 h-4" />
                My Profile
              </Link>
            </li>
            <li>
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
