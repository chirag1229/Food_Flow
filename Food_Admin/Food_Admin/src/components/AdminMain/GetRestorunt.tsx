import { useEffect, useState } from "react";
import {
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Search,
  XCircle,
} from "lucide-react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import {
  approveRestaurant,
  getAllResto,
  rejectRestaurant,
} from "../Api/FetchAllResto";
import { useAlert } from "../../context/AlertContext";
import { RadialSpinner } from "../common/Loading";

interface Restaurant {
  _id: string;
  name: string;
  email: string;
  status: string;
  phone: string;
}

export default function GetRestorunt() {
  const [Restaurant, setRestaurant] = useState<Restaurant[]>([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [totalPages, setTotalPages] = useState(1);
  const [debounceTimer, setDebounceTimer] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const { showAlert } = useAlert();

  // Fetch All Restaurunt
  const fetchAllRestaurunt = async () => {
    try {
      const data = await getAllResto({ page, limit, search, status });
      setRestaurant(data.restaurants);
      setTotalPages(data.totalPages);
    } catch (error) {
      console.error("Error fetching restaurants:", error);
    } finally {
      setLoading(false);
    }
  };

  // api call in delay in searching time
  useEffect(() => {
    setLoading(true);
    if (debounceTimer) clearTimeout(debounceTimer);

    const timer = setTimeout(() => {
      fetchAllRestaurunt();
    }, 1000);

    setDebounceTimer(timer);

    return () => clearTimeout(timer);
  }, [page, search, status]);

  // Approve restaurant
  const StatusApproveApi = async (restaurantId: string) => {
    try {
      const res = await approveRestaurant(restaurantId);
      console.log("Approved:", res);

      await fetchAllRestaurunt();

      showAlert("success", "Restaurant Status Approved successfully");
    } catch (error) {
      showAlert("error", "Error approving restaurant");
    }
  };

  // Reject restaurant
  const StatusRejectApi = async (restaurantId: string) => {
    try {
      const res = await rejectRestaurant(restaurantId);
      console.log("Rejected:", res);

      await fetchAllRestaurunt();

      showAlert("error", "Restaurant Status Rejected successfully");
    } catch (error) {
      showAlert("error", "Error rejecting restaurant");
    }
  };

  // Pagination Controls
  const handlePrevPage = () => setPage((prev) => Math.max(prev - 1, 1));
  const handleNextPage = () =>
    setPage((prev) => Math.min(prev + 1, totalPages));

  return (
    <>
      <PageBreadcrumb pageTitle="All Restaurunt" />

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
        <div className="w-full bg-white/[0.02] py-3 px-3 rounded-t-lg shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
              All Restaurunt Table
            </h3>

            {/* Filters */}
            <div className="flex items-center gap-4 w-full max-w-3xl justify-end">
              {/* Search */}
              <div className="relative w-full max-w-sm">
                <input
                  type="text"
                  placeholder="Search Category..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10 pr-4 py-2 border mt-1 border-gray-300 rounded-lg dark:bg-gray-800 dark:text-white dark:border-gray-700 w-full"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>

              {/* Status Filter */}
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-48 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700 px-3 py-2 text-sm shadow-sm text-gray-700"
              >
                <option value="">All Status</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table Start */}
        <div className="w-full overflow-x-auto">
          <table className="min-w-[700px] w-full">
            <thead className="border-b border-gray-100 dark:border-white/[0.05]">
              <tr>
                <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                  No
                </th>
                <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                  Name
                </th>
                <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                  Email
                </th>
                <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                  phone
                </th>
                <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                  status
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
                    className="px-4 py-6 text-gray-500 dark:text-gray-400"
                  >
                    <span className="animate-pulse">
                      <RadialSpinner
                        size="lg"
                        color="white"
                        text="Loading Restaurants..."
                      />
                    </span>
                  </td>
                </tr>
              ) : Restaurant.length > 0 ? (
                Restaurant.map((resto, index) => (
                  <tr
                    key={resto._id}
                    className="hover:bg-gray-50 dark:hover:bg-white/[0.02]"
                  >
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                      {(page - 1) * limit + index + 1}
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                      {resto.name}
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                      {resto.email}
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                      {resto.phone}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium
                        ${
                          resto.status === "approved"
                            ? "bg-green-100 text-green-700"
                            : resto.status === "rejected"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {resto.status.charAt(0).toUpperCase() +
                          resto.status.slice(1)}
                      </span>
                    </td>

                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                      <div className="flex items-center justify-center gap-2">
                        {resto.status === "approved" ? (
                          <span className="flex items-center text-green-600 font-medium">
                            <CheckCircle className="w-5 h-5" />
                          </span>
                        ) : resto.status === "rejected" ? (
                          <span className="flex items-center text-red-600 font-medium">
                            <XCircle className="w-5 h-5" />
                          </span>
                        ) : (
                          <>
                            <button
                              onClick={() => StatusApproveApi(resto._id)}
                              className="px-2 py-1 text-xs rounded bg-green-600 text-white hover:bg-green-700"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => StatusRejectApi(resto._id)}
                              className="px-2 py-1 text-xs rounded bg-yellow-600 text-white hover:bg-yellow-700"
                            >
                              Reject
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-6 text-gray-500 dark:text-gray-400"
                  >
                    No Restaurant found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          {/* Table End */}
        </div>

        {(totalPages > 1 || Restaurant.length >= limit) && (
          <div className="flex flex-col sm:flex-row sm:justify-between items-center gap-4 px-4 py-4 border-t border-gray-200 dark:border-white/[0.1] text-sm text-gray-700 dark:text-gray-300">
            <div>
              Page {page} of {totalPages} • Showing {(page - 1) * limit + 1}–
              {Math.min(page * limit, Restaurant.length + (page - 1) * limit)}{" "}
              Items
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
    </>
  );
}
