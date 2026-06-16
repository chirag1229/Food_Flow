import { Trash2, X } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { fetchMenuName } from "../../Api/menuApi";
import { useAlert } from "../../../context/AlertContext";
import { Link, useLocation, useNavigate } from "react-router";
import axios from "axios";
import { API_URL } from "../../Server/Server";
import PageBreadcrumb from "../../common/PageBreadCrumb";
import { getCategoryName } from "../../Api/CategoryAPi";

export interface Variant {
  size: string;
  price: string;
}

export interface AddOn {
  name: string;
  price: string;
}

export interface Menu {
  _id: string;
  title: string;
}

export interface Item {
  _id?: string;
  name: string;
  imageUrl: string | File | null;
  description: string;
  hasVariants: boolean;
  price: number;
  oldPrice: number;
  menuId: string;
  categoryId: string;
  variants: Variant[];
  addOns: AddOn[];
}

export interface Category {
  _id: string;
  name: string;
}

export const ItemForm = () => {
  const { showAlert } = useAlert();
  const navigate = useNavigate();
  const location = useLocation();
  const item: Item | null = location.state?.item || null;

  const [formData, setFormData] = useState<Item>({
    name: "",
    imageUrl: null,
    description: "",
    hasVariants: false,
    price: 0,
    oldPrice: 0,
    menuId: "",
    categoryId: "",
    variants: [],
    addOns: [],
  });

  const [selectedMenu, setSelectedMenu] = useState("");
  const [menuDropdownOpen, setMenuDropdownOpen] = useState(false);
  const [categotyDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const menuDropdownRef = useRef<HTMLDivElement>(null);
  const categoryDropdownRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [menus, setMenus] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(false);

  // Get Edit Data
  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name || "",
        description: item.description || "",
        price: item.price || 0,
        oldPrice: item.oldPrice || 0,
        imageUrl: item.imageUrl || "",
        hasVariants: item.hasVariants || false,
        variants: item.hasVariants ? item.variants || [] : [],
        addOns: item.addOns || [],
        menuId: item.menuId || "",
        categoryId: item.categoryId || "",
      });
      setSelectedMenu(item.menuId);
      setSelectedCategory(item.categoryId);
    }
  }, [item]);

  // Fetch Menu
  const fetchMenuName1 = async () => {
    const restaurantId = localStorage.getItem("restaurantId");
    if (!restaurantId) return;

    if (!menus || menus.length === 0) {
      try {
        const data = await fetchMenuName(restaurantId);
        setMenus(data || []);
      } catch (error) {
        console.error("Error fetching menus:", error);
      }
    }
  };

  // Fetch Category
  const fetchCategories = async () => {
    const restaurantId = localStorage.getItem("restaurantId");
    if (!restaurantId) return;

    if (!categories || categories.length === 0) {
      try {
        const data = await getCategoryName(restaurantId);
        setCategories(data || []);
      } catch (error) {
        console.error("Error fetching menus:", error);
      }
    }
  };

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        menuDropdownRef.current &&
        !(menuDropdownRef.current as any).contains(event.target as Node)
      ) {
        setMenuDropdownOpen(false);
      }

      if (
        categoryDropdownRef.current &&
        !(categoryDropdownRef.current as any).contains(event.target as Node)
      ) {
        setCategoryDropdownOpen(false);
      }
    }

    if (menuDropdownOpen || categotyDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuDropdownOpen, categotyDropdownOpen]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;

    const checked =
      type === "checkbox" && "checked" in e.target
        ? (e.target as HTMLInputElement).checked
        : false;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleVariantChange = (
    index: number,
    key: keyof Variant,
    value: string
  ) => {
    const updated = [...formData.variants];
    updated[index][key] = value;
    setFormData((prev) => ({ ...prev, variants: updated }));
  };

  const handleAddVariant = () => {
    setFormData((prev) => ({
      ...prev,
      variants: [...prev.variants, { size: "", price: "" }],
    }));
  };

  const handleRemoveVariant = (index: number) => {
    const updated = [...formData.variants];
    updated.splice(index, 1);
    setFormData((prev) => ({ ...prev, variants: updated }));
  };

  const handleAddOnChange = (
    index: number,
    key: keyof AddOn,
    value: string
  ) => {
    const updated = [...formData.addOns];
    updated[index][key] = value;
    setFormData((prev) => ({ ...prev, addOns: updated }));
  };

  const handleAddAddon = () => {
    setFormData((prev) => ({
      ...prev,
      addOns: [...prev.addOns, { name: "", price: "" }],
    }));
  };

  const handleRemoveAddon = (index: number) => {
    const updated = [...formData.addOns];
    updated.splice(index, 1);
    setFormData((prev) => ({ ...prev, addOns: updated }));
  };

  // Create/Edit Api
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedMenu || !selectedCategory) {
      showAlert("error", "Please select menu and category");
      return;
    }

    setLoading(true);
    try {
      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("description", formData.description);
      formDataToSend.append("menuId", selectedMenu);
      formDataToSend.append("categoryId", selectedCategory);
      formDataToSend.append(
        "hasVariants",
        formData.hasVariants ? "true" : "false"
      );
      if (formData.hasVariants) {
        formData.variants?.forEach((variant, idx) => {
          formDataToSend.append(`variants[${idx}][size]`, variant.size);
          formDataToSend.append(
            `variants[${idx}][price]`,
            variant.price.toString()
          );
        });
      } else {
        formDataToSend.append("price", formData.price?.toString() || "0");
        formDataToSend.append("oldPrice", formData.oldPrice?.toString() || "0");
      }
      formData.addOns?.forEach((addon, idx) => {
        formDataToSend.append(`addOns[${idx}][name]`, addon.name);
        formDataToSend.append(`addOns[${idx}][price]`, addon.price.toString());
      });
      if (formData.imageUrl instanceof File) {
        formDataToSend.append("imageUrl", formData.imageUrl);
      }

      if (item?._id) {
        // EDIT Api
           await axios.put(
          `${API_URL}/menu/${selectedMenu}/categories/${selectedCategory}/items/${item._id}`,
          formDataToSend,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );

        showAlert("success", "Item updated successfully");
      } else {
        // CREATE Api
        if (!(formData.imageUrl instanceof File)) {
          showAlert("error", "Please select a valid image file");
          setLoading(false);
          return;
        }
        await axios.post(
          `${API_URL}/menu/${selectedMenu}/categories/${selectedCategory}/items`,
          formDataToSend,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );
        showAlert("success", "Item created successfully");
      }
      setTimeout(() => {
        navigate("/item-table");
      }, 300);
    } catch (err: any) {
      console.error("API error:", err.response?.data || err.message);
      showAlert("error", err.response?.data?.err || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageBreadcrumb
        pageTitle={item ? "Edit Item" : "Add New Item"}
        parentLinks={[{ name: "Items Table", to: "/item-table" }]}
      />
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <form
          onSubmit={handleSubmit}
          className="max-w-full mx-auto p-6 bg-white rounded-xl shadow-md space-y-5 dark:bg-white/[0.03]"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300">
              {item ? "Edit Item" : "Add New Item"}
            </h2>
            {/* Item Table Navigation */}
            <Link
              to="/item-table"
              className="p-1 rounded-full text-gray-700 dark:text-gray-300 hover:bg-gray-25/3 transition"
              title="Close"
            >
              <X className="w-5 h-5" />
            </Link>
          </div>

          <div className="flex gap-3">
            {/* Menu dropdown */}
            <div className="w-1/2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Menu Name
              </label>
              <div className="relative" ref={menuDropdownRef as any}>
                <button
                  type="button"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700 flex justify-between items-center focus:outline-none"
                  onClick={() => {
                    fetchMenuName1();
                    setMenuDropdownOpen((open) => !open);
                  }}
                >
                  <span>
                    {menus.find((m) => m._id === selectedMenu)?.title ||
                      "-- Select Menu --"}
                  </span>
                  <svg
                    className={`w-4 h-4 ml-2 transition-transform ${
                      menuDropdownOpen ? "rotate-180" : ""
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
                {menuDropdownOpen && (
                  <div
                    className="absolute z-10 mt-1 w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-lg max-h-56 overflow-y-auto custom-scrollbar"
                    style={{ maxHeight: "220px" }}
                  >
                    <div
                      className="px-4 py-2 text-gray-500 dark:text-gray-400 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
                      onClick={() => {
                        setSelectedMenu("");
                        setMenuDropdownOpen(false);
                      }}
                    >
                      -- Select Menu --
                    </div>
                    {menus.map((m) => (
                      <div
                        key={m._id}
                        className={`px-4 py-2 cursor-pointer ${
                          selectedMenu === m._id
                            ? "bg-blue-600 text-white"
                            : "text-gray-700 dark:text-gray-200"
                        } hover:bg-blue-100 dark:hover:bg-gray-700`}
                        onClick={() => {
                          setSelectedMenu(m._id);
                          setMenuDropdownOpen(false);
                        }}
                      >
                        {m.title}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Category dropdown */}
            <div className="w-1/2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Category Name
              </label>
              <div className="relative" ref={categoryDropdownRef as any}>
                <button
                  type="button"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700 flex justify-between items-center focus:outline-none"
                  onClick={() => {
                    fetchCategories();
                    setCategoryDropdownOpen((open) => !open);
                  }}
                >
                  <span>
                    {categories.find((c) => c._id === selectedCategory)?.name ||
                      "-- Select Category --"}
                  </span>
                  <svg
                    className={`w-4 h-4 ml-2 transition-transform ${
                      categotyDropdownOpen ? "rotate-180" : ""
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
                {categotyDropdownOpen && (
                  <div
                    className="absolute z-10 mt-1 w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-lg max-h-56 overflow-y-auto custom-scrollbar"
                    style={{ maxHeight: "220px" }}
                  >
                    <div
                      className="px-4 py-2 text-gray-500 dark:text-gray-400 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
                      onClick={() => {
                        setSelectedCategory("");
                        setCategoryDropdownOpen(false);
                      }}
                    >
                      -- Select Category --
                    </div>
                    {categories.map((cat: any) => (
                      <div
                        key={cat._id}
                        className={`px-4 py-2 cursor-pointer ${
                          selectedCategory === cat._id
                            ? "bg-blue-600 text-white"
                            : "text-gray-700 dark:text-gray-200"
                        } hover:bg-blue-100 dark:hover:bg-gray-700`}
                        onClick={() => {
                          setSelectedCategory(cat._id);
                          setCategoryDropdownOpen(false);
                        }}
                      >
                        {cat.name}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="w-1/2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Item Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter Item Name"
                required
                className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700"
              />
            </div>
            <div className="w-1/2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    imageUrl: e.target.files?.[0] || null,
                  })
                }
                className="w-full mt-1 px-4 py-2 border rounded dark:bg-gray-800 dark:text-white dark:border-gray-700"
              />
              {typeof formData.imageUrl === "string" && (
                <img
                  src={`${API_URL.replace(/\/$/, "")}${formData.imageUrl}`}
                  alt="Current item"
                  className="mb-2 h-24 object-contain rounded mt-2"
                />
              )}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={2}
              placeholder="Enter Item Description"
              required
              className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700"
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Add Variants?
            </label>
            <input
              type="checkbox"
              name="hasVariants"
              checked={formData.hasVariants}
              onChange={handleInputChange}
            />
          </div>

          <div className="flex gap-3">
            <div className="w-1/2">
              {!formData.hasVariants && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Price
                  </label>
                  <input
                    type="number"
                    name="price"
                    min="0"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                    className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700 no-spinner"
                  />
                </div>
              )}
            </div>
            <div className="w-1/2">
              {!formData.hasVariants && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Old Price
                  </label>
                  <input
                    type="number"
                    name="oldPrice"
                    min="0"
                    value={formData.oldPrice}
                    onChange={handleInputChange}
                    required
                    className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700 no-spinner"
                  />
                </div>
              )}
            </div>
          </div>
          {formData.hasVariants && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Variants
              </label>
              {formData.variants.map((variant, index) => (
                <div key={index} className="flex gap-2 items-center mb-2">
                  <input
                    type="text"
                    placeholder="Ex: Small, Medium, Large"
                    value={variant.size}
                    onChange={(e) =>
                      handleVariantChange(index, "size", e.target.value)
                    }
                    className="flex-1 p-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700"
                  />
                  <input
                    type="number"
                    placeholder="Variant price"
                    min="0"
                    value={variant.price}
                    onChange={(e) =>
                      handleVariantChange(index, "price", e.target.value)
                    }
                    className="w-32 p-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700 no-spinner"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveVariant(index)}
                    className=" font-semibold dark:bg-gray-800  hover:shadow-md p-2 rounded-md"
                  >
                    <Trash2 className="w-5 h-5 text-red-600" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="text-blue-600 mt-1"
                onClick={handleAddVariant}
              >
                + Add Variant
              </button>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Add-ons
            </label>
            {formData.addOns.map((addOn, index) => (
              <div key={index} className="flex gap-2 items-center mb-2">
                <input
                  type="text"
                  placeholder="Add-on name"
                  value={addOn.name}
                  onChange={(e) =>
                    handleAddOnChange(index, "name", e.target.value)
                  }
                  className="flex-1 p-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700"
                />
                <input
                  type="number"
                  min="0"
                  placeholder="Add-on price"
                  value={addOn.price}
                  onChange={(e) =>
                    handleAddOnChange(index, "price", e.target.value)
                  }
                  className="w-32 p-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700 no-spinner"
                />

                <button
                  type="button"
                  onClick={() => handleRemoveAddon(index)}
                  className=" font-semibold dark:bg-gray-800  hover:shadow-md p-2 rounded-md"
                >
                  <Trash2 className="w-5 h-5 text-red-600" />
                </button>
              </div>
            ))}
            <button
              type="button"
              className="text-blue-600 mt-1"
              onClick={handleAddAddon}
            >
              + Add Add-on
            </button>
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
                  {item ? "Updating..." : "Creating..."}
                </span>
              ) : (
                <>{item ? "Update" : "Create"}</>
              )}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};
