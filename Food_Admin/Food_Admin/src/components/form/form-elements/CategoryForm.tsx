import { Link, useLocation, useNavigate } from "react-router";
import { useState, useRef, useEffect } from "react";
import { createCategory, updateCategory } from "../../Api/CategoryAPi";
import { useAlert } from "../../../context/AlertContext";
import { Menu, X } from "lucide-react";
import PageBreadcrumb from "../../common/PageBreadCrumb";
import { fetchMenuName } from "../../Api/menuApi";
import { API_URL } from "../../Server/Server";

export interface Menu {
  _id: string;
  title: string;
}

export default function CategoryForm() {
  const location = useLocation();
  const navigate = useNavigate();
  const { showAlert } = useAlert();
  const { category: editingCategory } = location.state || {};
  const [formdata, setFormData] = useState({
    name: editingCategory?.name || "",
    imageUrl: editingCategory?.imageUrl || null,
    description: editingCategory?.description || "",
  });
  const [menu, setMenu] = useState<Menu[]>([]);
  const [selected, setSelected] = useState(editingCategory?.menuId || "");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const category = location.state?.item || null;

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

  const [loading, setLoading] = useState(false);

  // Fetch Menu Name API
  const fetchMenuName1 = async () => {
    const restaurantId = localStorage.getItem("restaurantId");
    if (!restaurantId) return;

    if (menu.length === 0) {
      try {
        const data = await fetchMenuName(restaurantId);
        setMenu(data || []);
      } catch (error) {
        console.error("Error fetching menus:", error);
      }
    }
  };

  // Create/Update Category
  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();

  //   // Basic validation
  //   if (!formdata.name?.trim()) {
  //     showAlert("error", "Category name is required");
  //     return;
  //   }
  //   if (!menu) {
  //     showAlert("error", "Please select a menu");
  //     return;
  //   }
  //   if (!formdata.description?.trim()) {
  //     showAlert("error", "Description is required");
  //     return;
  //   }
  //   setLoading(true);
  //   try {
  //     if (editingCategory) {
  //       await updateCategory(selected, editingCategory._id, formdata);
  //       showAlert("success", "Category updated successfully");
  //     } else {
  //       await createCategory(selected, formdata);
  //       showAlert("success", "Category created successfully");
  //     }
  //     navigate("/category-table");
  //   } catch (error: any) {
  //     const errorMessage =
  //       error?.response?.data?.message ||
  //       error?.message ||
  //       "Something went wrong";
  //     showAlert("error", errorMessage);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formdata.name.trim())
      return showAlert("error", "Category name is required");
    if (!menu) return showAlert("error", "Please select a menu");
    if (!formdata.description.trim())
      return showAlert("error", "Description is required");

    const data = new FormData();
    data.append("name", formdata.name);
    data.append("description", formdata.description);

    if (formdata.imageUrl) {
      data.append("imageUrl", formdata.imageUrl);
    }

    setLoading(true);
    try {
      if (editingCategory) {
        await updateCategory(selected, editingCategory._id, data);
        showAlert("success", "Category updated successfully");
      } else {
        await createCategory(selected, data);
        showAlert("success", "Category created successfully");
      }
      navigate("/category-table");
    } catch (error: any) {
      showAlert(
        "error",
        error?.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };  

  return (
    <>
      <PageBreadcrumb
        pageTitle={category ? "Edit Category" : "Add New Category"}
        parentLinks={[{ name: "Category Table", to: "/category-Table" }]}
      />

      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="space-y-6">
          <form
            onSubmit={handleSubmit}
            className="max-w-full mx-auto p-6 bg-white rounded-xl shadow-md space-y-5 dark:bg-white/[0.03]"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300">
                {editingCategory ? "Edit Category" : "Add New Category"}
              </h2>

              <Link
                to="/category-Table"
                className="p-1 rounded-full text-gray-700 dark:text-gray-300 hover:bg-gray-25/3 transition"
                title="Close"
              >
                <X className="w-5 h-5" />
              </Link>
            </div>

            <div className="flex gap-3">
              <div className="w-1/2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Menu Name
                </label>
                <div className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700 flex justify-between items-center focus:outline-none"
                    onClick={() => {
                      fetchMenuName1();
                      setDropdownOpen((open) => !open);
                    }}
                  >
                    <span>
                      {menu.find((m) => m._id === selected)?.title ||
                        "-- Select Menu --"}
                    </span>
                    <svg
                      className={`w-4 h-4 ml-2 transition-transform ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  {dropdownOpen && (
                    <div
                      className="absolute z-10 mt-1 w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-lg max-h-56 overflow-y-auto custom-scrollbar"
                      style={{ maxHeight: "215px" }}
                    >
                      <div
                        className="px-4 py-2 text-gray-500 dark:text-gray-400 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
                        onClick={() => {
                          setSelected("");
                          setDropdownOpen(false);
                        }}
                      >
                        -- Select Menu --
                      </div>
                      {menu.map((m) => (
                        <div
                          key={m._id}
                          className={`px-4 py-2 cursor-pointer ${
                            selected === m._id
                              ? "bg-blue-600 text-white"
                              : "text-gray-700 dark:text-gray-200"
                          } hover:bg-blue-100 dark:hover:bg-gray-700`}
                          onClick={() => {
                            setSelected(m._id);
                            setDropdownOpen(false);
                          }}
                        >
                          {m.title}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="w-1/3">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Category Name
                </label>
                <input
                  value={formdata.name}
                  onChange={(e) =>
                    setFormData({ ...formdata, name: e.target.value })
                  }
                  className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700"
                  placeholder="Enter Category Name"
                />
              </div>

              <div className="w-1/3">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setFormData({
                      ...formdata,
                      imageUrl: e.target.files?.[0] || null,
                    })
                  }
                  className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700"
                />
                {typeof formdata.imageUrl === "string" && (
                  <img
                    src={`${API_URL.replace(/\/$/, "")}${formdata.imageUrl}`}
                    alt="Current item"
                    className="mb-2 h-24 object-contain rounded mt-2"
                  />
                )}
              </div>
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                Description
              </label>
              <textarea
                value={formdata.description}
                onChange={(e) =>
                  setFormData({ ...formdata, description: e.target.value })
                }
                rows={4}
                placeholder="Write Description ..."
                className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700"
              ></textarea>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="w-[200px] py-2 mt-4 text-white bg-blue-600 rounded-md hover:bg-blue-700 transition flex items-center justify-center"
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
                    {editingCategory ? "Updating..." : "Creating..."}
                  </span>
                ) : (
                  <>{editingCategory ? "Update" : "Create"}</>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
