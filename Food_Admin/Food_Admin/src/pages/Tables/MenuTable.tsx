import { useEffect, useState } from "react";

import {
  Edit,
  Plus,
  Search,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useAlert } from "../../context/AlertContext";
import { Link, useNavigate } from "react-router";
import {
  deleteMenu,
  fetchMenusByRestaurant,
} from "../../components/Api/menuApi";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { RadialSpinner } from "../../components/common/Loading";
import DeleteConfirmationModal from "../../components/common/DeleteComponent";
import { MenuItem } from "./interface";

export default function MenuTable() {
  const [loading, setLoading] = useState(false);
  const { showAlert } = useAlert();
  const navigate = useNavigate();
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [menuToDelete, setMenuToDelete] = useState<MenuItem | null>(null);
  const restaurantId = localStorage.getItem("restaurantId");
  const [searchTerm, setSearchTerm] = useState("");
  const [debounceTimer, setDebounceTimer] = useState<number | null>(null);
  const [totalMenus, setTotalMenus] = useState(0);

  // pagination State
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  // inside useEffect
  useEffect(() => {
    if (!restaurantId) return;

    setLoading(true);

    const getMenus = async () => {
      try {
        const response = await fetchMenusByRestaurant(
          restaurantId,
          page,
          limit,
          searchTerm
        );

        setMenuItems(response.data);
        setTotalMenus(response.data.totalMenus || 0);
        setTotalPages(response.totalPages);
      } finally {
        setLoading(false);
      }
    };

    if (debounceTimer) clearTimeout(debounceTimer);

    const timer = setTimeout(() => {
      getMenus();
    }, 500);

    setDebounceTimer(timer);

    return () => clearTimeout(timer);
  }, [restaurantId, page, searchTerm]);

  // delete function
  const handleDelete = async () => {
    if (!menuToDelete) return;
    try {
      await deleteMenu(menuToDelete._id);
      showAlert("success", "Menu delete successfully");
      setMenuItems((prev) =>
        prev.filter((menu) => menu._id !== menuToDelete._id)
      );
    } catch (error) {
      showAlert("error", "Failed to delete menu");
    } finally {
      setMenuToDelete(null);
    }
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
    }
  };

  return (
    <>
      <PageBreadcrumb pageTitle="Menu Table" />
      {/* Menu Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
        <div className="w-full bg-white/[0.02] py-3 px-3 rounded-t-lg shadow-md">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
              Menu Table
            </h3>

            {/* Search bar */}
            <div className="flex items-center justify-end w-full max-w-4xl mb-4">
              {/* Search Bar */}
              <div className="relative w-full max-w-sm">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search Menu ..."
                  className="pl-10 pr-4 py-2 border mt-1 border-gray-300 rounded-lg dark:bg-gray-800 dark:text-white dark:border-gray-700 w-full"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>

              {/* Add Menu Button */}
              <Link
                to="/menu-form"
                className="ml-4 inline-flex items-center gap-2 px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition duration-200 shadow-md"
              >
                <Plus className="w-4 h-4" />
                Add Menu
              </Link>
            </div>
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="min-w-[700px] w-full">
            <thead className="border-b border-gray-100 dark:border-white/[0.05]">
              <tr>
                <th className="px-5 py-4 text-md text-gray-700 dark:text-gray-500">
                  No
                </th>
                <th className="px-5 py-4 text-md text-gray-700 dark:text-gray-500">
                  Menu Name
                </th>
                <th className="px-5 py-4 text-md text-gray-700 dark:text-gray-500">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-white/[0.05] text-center">
              {loading ? (
                <tr>
                  <td
                    colSpan={3}
                    className="px-4 py-6 text-md text-gray-500 dark:text-gray-400"
                  >
                    <RadialSpinner
                      size="lg"
                      color="white"
                      text="Loading Menus..."
                    />
                  </td>
                </tr>
              ) : menuItems.length > 0 ? (
                menuItems.map((item, index) => (
                  <tr
                    key={item._id}
                    className="hover:bg-gray-50 dark:hover:bg-white/[0.02]"
                  >
                    <td className="px-4 py-3 text-md text-gray-700 dark:text-gray-300">
                      {(page - 1) * limit + index + 1}
                    </td>
                    <td className="px-4 py-3 text-md text-gray-700 dark:text-gray-300 capitalize">
                      {item.title}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-center gap-5">
                        <button
                          onClick={() =>
                            navigate("/menu-form", { state: { menu: item } })
                          }
                        >
                          <Edit className="w-5 h-5 text-blue-600" />
                        </button>
                        <button onClick={() => setMenuToDelete(item)}>
                          <Trash2 className="w-5 h-5 text-red-600 hover:text-red-800" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={3}
                    className="px-4 py-6 text-md text-gray-500 dark:text-gray-400"
                  >
                    No menu found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {(totalPages > 1 || menuItems.length >= limit) && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 dark:border-white/[0.05] bg-white dark:bg-white/[0.02]">
            <div className="text-sm text-gray-700 dark:text-gray-300">
              Page {page} of {totalPages} • Showing &nbsp;
              {Math.min(page * limit, totalMenus)} of {totalMenus} Menu
            </div>

            {/* Pagination controls */}
            <div className="flex items-center space-x-1">
              {/* Previous button */}
              <button
                onClick={() => handlePageChange(page - 1)}
                disabled={page === 1}
                className={`inline-flex items-center px-3 py-2 text-sm font-medium rounded-lg border transition-colors ${
                  page === 1
                    ? "text-gray-400 bg-gray-100 border-gray-200 cursor-not-allowed dark:bg-gray-800 dark:border-gray-700 dark:text-gray-600"
                    : "text-gray-700 bg-white border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>

              {[...Array(totalPages)].map((_, idx) => (
                <button
                  key={idx + 1}
                  onClick={() => setPage(idx + 1)}
                  className={`px-3 py-1.5 rounded-md border ${
                    page === idx + 1
                      ? "bg-blue-600 text-white border-blue-600"
                      : "text-gray-700 dark:text-gray-200 border-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  {idx + 1}
                </button>
              ))}

              {/* Next button */}
              <button
                onClick={() => handlePageChange(page + 1)}
                disabled={page === totalPages}
                className={`inline-flex items-center px-3 py-2 text-sm font-medium rounded-lg border transition-colors ${
                  page === totalPages
                    ? "text-gray-400 bg-gray-100 border-gray-200 cursor-not-allowed dark:bg-gray-800 dark:border-gray-700 dark:text-gray-600"
                    : "text-gray-700 bg-white border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                }`}
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={!!menuToDelete}
        itemName={menuToDelete?.title}
        onCancel={() => setMenuToDelete(null)}
        onConfirm={() => {
          if (menuToDelete) handleDelete();
        }}
      />
    </>
  );
}
