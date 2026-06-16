import { useState, useRef, useEffect } from "react";
import { Bell, Check, X } from "lucide-react";
import { getnotification, markNotificationRead } from "../Api/Notification";
import { useAlert } from "../../context/AlertContext";
import { useAuth } from "../../context/AuthProvider";

interface Notification {
  id: string;
  _id: string;
  name: string;
  email: string;
  status: string;
  phone: string;
  ownerName: string;
  address: String;
  cuisines: string;
  read?: boolean;
}

export default function NotificationDropdown() {
  const { role } = useAuth();
  const { showAlert } = useAlert();
  const [data, setData] = useState<Notification[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await getnotification();
        setData(res);
      } catch (error) {
        console.error("Error fetching notifications:", error);
      }
    };

    if (role === "admin") {
      fetchNotifications();
    }
  }, [role]);

  // mark as a done api
  const handleMarkRead = async (id: string) => {
    try {
      const res = await markNotificationRead(id);
      if (res.success) {
        showAlert("success", "Notification marked as done successfully!");

        // Remove it read notification
        setNotifications((prev) => prev.filter((item) => item._id !== id));
      } else {
        showAlert("error", res.message || "Something went wrong");
      }
    } catch (err: any) {
      console.error(err);
      showAlert("error", "Failed to update notification");
    }
  };

  // DropDown Function
  function toggleDropdown() {
    setIsOpen(!isOpen);
  }

  function closeDropdown() {
    setIsOpen(false);
  }

  const handleClick = () => {
    toggleDropdown();
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        closeDropdown();
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bell Icon */}
      <button
        className="relative flex items-center justify-center text-gray-500 transition-colors bg-white border border-gray-200 rounded-full hover:text-gray-700 h-11 w-11 hover:bg-gray-100 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
        onClick={toggleDropdown}
      >
        {notifications.length > 0 && (
          <span className="absolute right-0 top-0.5 z-10 h-2 w-2 rounded-full bg-orange-400">
            <span className="absolute inline-flex w-full h-full bg-orange-400 rounded-full opacity-75 animate-ping"></span>
          </span>
        )}
        <Bell className="w-5 h-5" />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 flex h-[410px] w-[90vw] max-w-sm sm:w-[350px] flex-col rounded-2xl border border-gray-200 bg-white p-3 shadow-lg dark:border-gray-800 dark:bg-gray-900 z-50">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100 dark:border-gray-700">
            <h5 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
              Notifications
            </h5>
            <button
              onClick={handleClick}
              className="text-gray-500 transition dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/*List of notifications */}
          <div className="flex flex-col h-auto overflow-y-auto">
            {data.filter((n) => !n.read).length === 0 ? (
              <p className="text-center text-gray-500 dark:text-gray-400 py-4">
                No new notifications 🎉
              </p>
            ) : (
              data
                .filter((notification) => !notification.read)
                .map((notification) => (
                  <div
                    key={notification.id}
                    className="flex items-center gap-3 px-4 py-3 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                  >
                    {/* Avatar */}
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-300 dark:border-gray-600">
                      <img
                        src={"/default-avatar.png"}
                        alt="User"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* User Info */}
                    <div className="flex flex-col flex-1">
                      <span className="font-semibold text-gray-900 dark:text-gray-100">
                        {notification?.email}
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {notification?.name}
                      </span>
                      <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                        <span className="flex items-center gap-1">
                          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                          {notification?.phone}
                        </span>
                        <span>•</span>
                        <span>{notification?.address}</span>
                      </div>
                    </div>

                    {/* Read button */}
                    <button
                      onClick={() => handleMarkRead(notification._id)}
                      className="ml-auto text-gray-400 hover:text-green-500"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  </div>
                ))
            )}
          </div>
          <button
            className="block w-full px-4 py-2 mt-3 text-sm font-medium text-center text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 transition-colors"
            onClick={closeDropdown}
          >
            View All Notifications
          </button>
        </div>
      )}
    </div>
  );
}
