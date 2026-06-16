import { ChevronLeft, ChevronRight, Search, Star, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { deleteReview, getReview } from "../../components/Api/ReviewApi";
import { RadialSpinner } from "../../components/common/Loading";
import { useAlert } from "../../context/AlertContext";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";

type Reviews = {
  userId: {
    _id: string;
    userName: string;
  };
  createdAt: string;
  orderId: string;
  rating: string;
  comment: string;
};

const Usereview = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalReview, setTotalReviews] = useState(0);
  const [limit] = useState(10);
  const [review, setReview] = useState<Reviews[]>([]);
  const [Average, setAverage] = useState("");
  const [loading, setLoading] = useState(false);
  const { showAlert } = useAlert();
  const [debounceTimer, setDebounceTimer] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);

  // fetch All reviews
  const getAllReview = async () => {
    try {
      const data = await getReview(search, page, limit);
      setReview(data.data);
      setAverage(data.averageRating);
      setTotalPages(data.totalPages);
      setTotalReviews(data.totalReview);
    } catch (error) {
      console.error("Failed to fetch Review:", error);
      showAlert("error", "Failed to fetch Review");
    } finally {
      setLoading(false);
    }
  };

  // Fetch orders on mount and when dependencies change
  useEffect(() => {
    setLoading(true);
    if (debounceTimer) clearTimeout(debounceTimer);

    const timer = setTimeout(() => {
      getAllReview();
    }, 1000);

    setDebounceTimer(timer);

    return () => clearTimeout(timer);
  }, [search, page]);

  // Delete Review
  const userReviewDelete = async (userId: string) => {
    setDeleting(true);
    try {
      await deleteReview(userId);
      showAlert("success", "Review deleted successfully");

      await getAllReview();
    } catch (error: any) {
      showAlert("error", error.response?.data?.message || "Delete failed");
    } finally {
      setDeleting(false);
    }
  };

  // Pagination Controls
  const handlePrevPage = () => setPage((prev) => Math.max(prev - 1, 1));
  const handleNextPage = () =>
    setPage((prev) => Math.min(prev + 1, totalPages));

  return (
    <>
      <PageBreadcrumb pageTitle="Review Table" />
      <div className="p-4 md:p-6 overflow-hidden rounded-xl  border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
        {/* Header */}
        <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h1 className="text-lg font-semibold text-gray-800 dark:text-white">
            Review Table
          </h1>
          <div className="flex flex-col md:flex-row gap-2 md:items-center">
            <div className="relative">
              <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-700 dark:text-gray-500"></span>
              <input
                type="text"
                placeholder="Search Review by Customer Name...."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="pl-10 border border-gray-300 w-full md:w-72 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700 px-3 py-2 pr-8 text-sm shadow-sm text-gray-700"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-hidden dark:border-white/[0.05] dark:bg-white/[0.03] rounded-md">
          <div className="overflow-x-auto">
            <table className="min-w-[700px] w-full text-center text-sm">
              <thead className="border-b border-gray-100 dark:border-white/[0.05] text-gray-700">
                <tr>
                  <th className="px-5 py-4 text-md text-gray-700 dark:text-gray-500">
                    No
                  </th>
                  <th className="px-5 py-4 text-md text-gray-700 dark:text-gray-500">
                    Order Number
                  </th>
                  <th className="px-5 py-4 text-md text-gray-700 dark:text-gray-500">
                    Date
                  </th>
                  <th className="px-5 py-4 text-md text-gray-700 dark:text-gray-500">
                    Customer
                  </th>
                  <th className="px-5 py-4 text-md text-gray-700 dark:text-gray-500">
                    Rating
                  </th>
                  <th className="px-5 py-4 text-md text-gray-700 dark:text-gray-500">
                    Review
                  </th>
                  <th className="px-5 py-4 text-md text-gray-700 dark:text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={10} className="text-center py-6 text-gray-500">
                      <RadialSpinner
                        size="lg"
                        color="white"
                        text="Loading Reviews..."
                      />
                    </td>
                  </tr>
                ) : !review || review.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="text-center py-6 text-gray-500">
                      No review found
                    </td>
                  </tr>
                ) : (
                  <>
                    {review.map((orderItem, index) => (
                      <tr
                        key={index + 1}
                        className="border-b border-gray-100 dark:border-white/[0.05] hover:bg-gray-50 dark:hover:bg-white/[0.02]"
                      >
                        <td className="px-4 py-3 whitespace-nowrap text-md text-gray-700 dark:text-gray-300">
                          {(page - 1) * limit + index + 1}
                        </td>
                        <td className="px-4 py-3">
                          <span className="font-semibold text-md text-gray-700 dark:text-gray-300">
                            {orderItem?.orderId}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="font-semibold text-md text-gray-700 dark:text-gray-300">
                            {new Date(
                              orderItem?.createdAt
                            ).toLocaleDateString()}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="font-medium text-md text-gray-700 dark:text-gray-300">
                            {orderItem.userId?.userName}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="flex justify-center gap-1 font-medium text-md text-gray-700 dark:text-gray-300">
                            {orderItem?.rating}
                            <Star className="w-5 h-5 text-yellow-400" />
                          </span>
                        </td>

                        <td className="px-4 py-3">
                          <span className="font-medium text-md text-gray-700 dark:text-gray-300">
                            {orderItem?.comment}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <button
                            onClick={() => {
                              if (
                                window.confirm(
                                  "Are you sure you want to delete this review?"
                                )
                              ) {
                                userReviewDelete(orderItem?.userId._id);
                              }
                            }}
                            disabled={deleting}
                          >
                            {deleting ? (
                              "Deleting..."
                            ) : (
                              <Trash2 className="text-red-500 hover:text-red-800" />
                            )}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </>
                )}
              </tbody>
            </table>

            <div className="font-semibold">
              <div className="flex justify-start align-center gap-3">
                <span className="pl-5 py-4 text-start text-gray-800 dark:text-gray-200">
                  Average Review:
                </span>
                <span className="flex gap-2 py-4 text-start text-yellow-400">
                  <Star className="w-5 h-5" />
                  {Average}
                </span>
                <td className=""></td>
              </div>
            </div>
          </div>
        </div>

        {/* Pagination Controls */}
        <div className="flex flex-col sm:flex-row sm:justify-between items-center gap-4 px-4 pt-6  border-t border-gray-200 dark:border-white/[0.1] text-sm text-gray-700 dark:text-gray-300">
          <div>
            Page {page} of {totalPages} • Showing &nbsp;
            {Math.min(page * limit, totalReview)} of {totalReview} Reviews
          </div>

          <div className="flex items-center space-x-1">
            <button
              onClick={handlePrevPage}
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

            <button
              onClick={handleNextPage}
              disabled={page === totalPages || review.length < limit}
              className={`inline-flex items-center px-3 py-2 text-sm font-medium rounded-lg border transition-colors ${
                page === totalPages || review.length < limit
                  ? "text-gray-400 bg-gray-100 border-gray-200 cursor-not-allowed dark:bg-gray-800 dark:border-gray-700 dark:text-gray-600"
                  : "text-gray-700 bg-white border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
              }`}
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Usereview;
``;
