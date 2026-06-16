import {
  ChevronLeft,
  ChevronRight,
  Edit,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAlert } from "../../context/AlertContext";
import { deleteItem, getAllItems } from "../../components/Api/ItemsApi";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { RadialSpinner } from "../../components/common/Loading";
import DeleteConfirmationModal from "../../components/common/DeleteComponent";
import { Item } from "./interface";
import { API_URL } from "../../components/Server/Server";

export default function ItemsTable() {
  const [items, setItems] = useState<Item[]>([]);
  const [itemToDelete, setItemToDelete] = useState<Item | null>(null);
  const { showAlert } = useAlert();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  // pagination and Search State
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [debounceTimer, setDebounceTimer] = useState<number | null>(null);

  // Fetch items
  useEffect(() => {
    setLoading(true);
    const loadItems = async () => {
      const restaurantId = localStorage.getItem("restaurantId");
      if (!restaurantId) {
        console.warn("Restaurant not found ");
        return;
      }
      try {
        const response = await getAllItems(
          restaurantId,
          page,
          limit,
          searchTerm
        );

        setItems(response.data);
        setTotalPages(response.totalPages);
      } finally {
        setLoading(false);
      }
    };

    if (debounceTimer) clearTimeout(debounceTimer);

    const timer = setTimeout(() => {
      loadItems();
    }, 500);

    setDebounceTimer(timer);

    return () => clearTimeout(timer);
  }, [searchTerm, page]);

  // Handle Delete
  const handleDelete = async (item: Item) => {
    if (!item.categoryId) {
      console.log("Category ID not found", item.categoryId);
      return;
    }

    try {
      const categoryId =
        typeof item.categoryId === "object"
          ? item.categoryId._id
          : item.categoryId;

      await deleteItem(categoryId, item._id);

      showAlert("success", "Item deleted successfully");

      setItems((prev) => prev.filter((i) => i._id !== item._id));
      setItemToDelete(null);
    } catch (error) {
      console.error("Delete error:", error);
      showAlert("error", "Failed to delete item");
    }
  };

  // Pagination Controls
  const handlePrevPage = () => setPage((prev) => Math.max(prev - 1, 1));
  const handleNextPage = () =>
    setPage((prev) => Math.min(prev + 1, totalPages));

  return (
    <>
      <PageBreadcrumb pageTitle="Items Table" />
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
        <div className="w-full bg-white/[0.02] py-3 px-3 rounded-t-lg shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
              Items Table
            </h3>

            {/* Search bar */}
            <div className="flex items-center justify-end w-full max-w-4xl mb-4">
              <div className="relative w-full max-w-sm">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search Item..."
                  className="pl-10 pr-4 py-2 border mt-1 border-gray-300 rounded-lg dark:bg-gray-800 dark:text-white dark:border-gray-700 w-full"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>

              {/* Add Item Button */}
              <Link
                to="/item-form"
                className="ml-4 inline-flex items-center gap-2 px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition duration-200 shadow-md"
              >
                <Plus className="w-4 h-4" />
                Add Item
              </Link>
            </div>
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="min-w-[700px] w-full">
            <thead className="border-b border-gray-100 dark:border-white/[0.05]">
              <tr>
                <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                  No
                </th>
                <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                  Image
                </th>
                <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                  Category Name
                </th>
                <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                  Item Name
                </th>
                <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                  Description
                </th>
                <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 dark:divide-white/[0.05] text-center">
              {loading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-6 text-gray-500 dark:text-gray-400 animate-pulse"
                  >
                    <RadialSpinner
                      size="lg"
                      color="white"
                      text="Loading Items..."
                    />
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-6 text-gray-500 dark:text-gray-400"
                  >
                    No items found.
                  </td>
                </tr>
              ) : (
                items.map((item, index) => (
                  <tr
                    key={item._id}
                    className="hover:bg-gray-50 dark:hover:bg-white/[0.02]"
                  >
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                      {(page - 1) * limit + index + 1}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-center">
                        <img
                          src={`${API_URL}${item?.imageUrl}`}
                          alt="item"
                          className="w-24 h-16 object-cover rounded-md"
                        />
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                      {item.categoryId?.name || "-"}
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                      {item?.name}
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300 max-w-xs break-words">
                      {item?.description}
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                      <div className="flex items-center justify-center gap-5">
                        <button
                          onClick={() =>
                            navigate("/item-form", {
                              state: { item: item },
                            })
                          }
                        >
                          <Edit className="w-5 h-5 text-blue-600 hover:text-blue-800" />
                        </button>
                        <button
                          onClick={() => setItemToDelete(item)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        {(totalPages > 1 || items.length >= limit) && (
          <div className="flex flex-col sm:flex-row sm:justify-between items-center gap-4 px-4 py-4 border-t border-gray-200 dark:border-white/[0.1] text-sm text-gray-700 dark:text-gray-300">
            <div>
              Page {page} of {totalPages} • Showing {(page - 1) * limit + 1}–
              {Math.min(page * limit, items.length + (page - 1) * limit)} Items
            </div>

            <div className="flex items-center space-x-1">
              <button
                onClick={handlePrevPage}
                disabled={page === 1}
                className={`inline-flex items-center px-3 py-2 text-sm font-medium rounded-lg border transition-colors${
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

              <button
                onClick={handleNextPage}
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
        isOpen={!!itemToDelete}
        itemName={itemToDelete?.name}
        onCancel={() => setItemToDelete(null)}
        onConfirm={() => itemToDelete && handleDelete(itemToDelete)}
      />
    </>
  );
}
