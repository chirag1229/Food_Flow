import axios, { AxiosError } from "axios";
import { API_URL } from "../../Server/Server";
import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router";
import { useAlert } from "../../../context/AlertContext";
import { X } from "lucide-react";
import PageBreadcrumb from "../../common/PageBreadCrumb";
import { useAuth } from "../../../context/AuthProvider";
import { authHeader } from "../../Utiles/AuthHeader";

interface MenuItem {
  _id: string;
  title: string;
}

export default function MenuForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const { showAlert } = useAlert();
  const { token, restaurantId } = useAuth();

  const menu = (location.state as { menu?: MenuItem })?.menu;
  const [title, setTitle] = useState(menu?.title || "");
  const isEditMode = !!menu;
  const [loading, setLoading] = useState(false);

  // Create/ Update Function
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      showAlert("error", "Menu name is required");
      return;
    }

    setLoading(true);
    try {
      if (isEditMode && menu) {
        // Update existing menu
        await axios.put(`${API_URL}/menu/${menu._id}`, { title }, authHeader());
        showAlert("success", "Menu updated successfully");
      } else {
        // Create new menu
        if (!restaurantId) {
          showAlert("error", "Restaurant ID missing");
          setLoading(false);
          return;
        }
        await axios.post(
          `${API_URL}/menu/${restaurantId}/createMenu`,
          { title },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        showAlert("success", "Menu created successfully");
      }

      setTitle("");
      navigate("/menu-Table");
    } catch (err) {
      const error = err as AxiosError;

      if (error.response && error.response.data) {
        const message =
          (error.response.data as any).message ||
          (error.response.data as any).error ||
          "API error";
        showAlert("error", message);
      } else {
        showAlert("error", "Unexpected error");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageBreadcrumb
        pageTitle={menu ? "Edit Menu" : "Add New Menu"}
        parentLinks={[{ name: "Menu Table", to: "/menu-Table" }]}
      />
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="space-y-6">
          <form
            onSubmit={handleSubmit}
            className="max-w-full mx-auto p-6 bg-white rounded-xl shadow-md space-y-5 dark:bg-white/[0.03]"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300">
                {isEditMode ? "Edit Menu" : "Add New Menu"}
              </h2>
              {/* Route Menu table */}
              <Link
                to="/menu-Table"
                className="p-1 rounded-full text-gray-700 dark:text-gray-300 hover:bg-gray-25/3 transition"
                title="Close"
              >
                <X className="w-5 h-5" />
              </Link>
            </div>

            <div>
              <label
                htmlFor="title"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Menu Name
              </label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700"
                placeholder="Enter Menu Name"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="w-[130px] py-2 mt-4 text-white bg-blue-600 rounded-md hover:bg-blue-700 transition flex items-center justify-center"
                disabled={loading}
              >
                {loading ? (
                  <span>
                    <svg
                      className="animate-spin h-4 w-4 mr-2 inline-block text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                      ></path>
                    </svg>
                    {isEditMode ? "Updating..." : "Creating..."}
                  </span>
                ) : (
                  <>{isEditMode ? "Update" : "Create"}</>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
