import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Edit,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { Link, useNavigate } from "react-router";
import { couponDelete, getAllCouponCode } from "../../components/Api/CouponApi";
import { formatCurrency } from "../../components/Utiles/Currency";
import { RadialSpinner } from "../../components/common/Loading";
import { Code } from "./interface";

export default function CouponCode() {
  const navigate = useNavigate();
  const [code, setCode] = useState<Code[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  // pagination State
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [debounceTimer, setDebounceTimer] = useState<number | null>(null);

  // get Coupon
  const getCoupon = async () => {
    const restaurantId = localStorage.getItem("restaurantId");
    if (!restaurantId) return;

    try {
      const res = await getAllCouponCode(restaurantId, page, limit, search);
      setCode(res.data);
      setTotalPages(res.totalPages);
    } catch (error) {
      console.log("server Error", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    if (debounceTimer) clearTimeout(debounceTimer);

    const timer = setTimeout(() => {
      getCoupon();
    }, 500);

    setDebounceTimer(timer);

    return () => clearTimeout(timer);
  }, [page, search]);

  // Delete Coupon
  const deleteCoupone = async (couponId: string) => {
    try {
      const restaurantId = localStorage.getItem("restaurantId");
      if (!restaurantId) {
        console.error("No restaurantId found");
        return;
      }

      const res = await couponDelete(restaurantId, couponId);

      if (res?.success) {
        setCode((prev) => prev.filter((c) => c._id !== couponId));
      } else {
        console.error("Delete failed:", res?.message || "Unknown error");
      }
    } catch (error) {
      console.error("Error deleting coupon:", error);
    }
  };

  // Pagination Controls
  const handlePrevPage = () => setPage((prev) => Math.max(prev - 1, 1));
  const handleNextPage = () =>
    setPage((prev) => Math.min(prev + 1, totalPages));

  return (
    <>
      <PageBreadcrumb pageTitle="Coupon Table" />

      {/* Menu Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
        <div className="w-full bg-white/[0.02] py-3 px-3 rounded-t-lg shadow-md">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
              Coupon Table
            </h3>

            {/* Search bar */}
            <div className="flex items-center justify-end w-full max-w-4xl mb-4">
              <div className="relative w-full max-w-sm">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search Coupon Name ..."
                  className="pl-10 pr-4 py-2 border mt-1 border-gray-300 rounded-lg dark:bg-gray-800 dark:text-white dark:border-gray-700 w-full"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>

              {/* Add Menu Button */}
              <Link
                to="/coupon-form"
                className="ml-4 inline-flex items-center gap-2 px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition duration-200 shadow-md"
              >
                <Plus className="w-4 h-4" />
                Add Coupon
              </Link>
            </div>
          </div>
        </div>

        {/* Coupon Table */}
        <div className="w-full overflow-x-auto">
          <table className="min-w-[700px] w-full">
            <thead className="border-b border-gray-100 dark:border-white/[0.05]">
              <tr>
                <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                  No
                </th>
                <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                  Coupon Name
                </th>
                <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                  DiscountType
                </th>
                <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                  DiscountValue
                </th>
                <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                  MinOrderAmount
                </th>
                <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                  ExpiryDate
                </th>
                <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-white/[0.05] text-center">
              {loading ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-6 text-gray-500 dark:text-gray-400 text-center"
                  >
                    <span className="animate-pulse">
                      {" "}
                      <RadialSpinner
                        size="lg"
                        color="white"
                        text="Loading Coupon..."
                      />
                    </span>
                  </td>
                </tr>
              ) : code.length > 0 ? (
                code.map((item, index) => (
                  <tr
                    key={item._id}
                    className="hover:bg-gray-50 dark:hover:bg-white/[0.02]"
                  >
                    <td className="px-4 py-3 text-md text-gray-700 dark:text-gray-300">
                      {(page - 1) * limit + index + 1}
                    </td>
                    <td className="px-4 py-3 text-md text-gray-700 dark:text-gray-300">
                      {item?.code}
                    </td>
                    <td className="px-4 py-3 text-md text-gray-700 dark:text-gray-300">
                      {item?.discountType}
                    </td>
                    <td className="px-4 py-3 text-md text-gray-700 dark:text-gray-300">
                      {item?.discountType === "percentage" ? (
                        <span>{item?.discountValue}%</span>
                      ) : item?.discountType === "flat" ? (
                        <span>₹{item?.discountValue}</span>
                      ) : (
                        <span>{item?.discountValue}</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-md text-gray-700 dark:text-gray-300">
                      {formatCurrency(item?.minOrderAmount)}
                    </td>
                    <td className="px-4 py-3 text-md text-gray-700 dark:text-gray-300">
                      {item?.expiryDate
                        ? new Date(item.expiryDate).toLocaleDateString()
                        : "—"}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-center gap-5">
                        <button
                          onClick={() =>
                            navigate("/coupon-form", {
                              state: { coupon: item },
                            })
                          }
                        >
                          <Edit className="w-5 h-5 text-blue-600" />
                        </button>
                        <button
                          onClick={() => {
                            if (
                              window.confirm(
                                "Are you sure you want to delete this Coupon?"
                              )
                            ) {
                              deleteCoupone(item._id);
                            }
                          }}
                        >
                          <Trash2 className="w-5 h-5 text-red-600 hover:text-red-800" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-6 text-gray-500 dark:text-gray-400 text-center"
                  >
                    No Coupon found
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {(totalPages > 1 || code.length >= limit) && (
            <div className="flex flex-col sm:flex-row sm:justify-between items-center gap-4 px-4 py-4 border-t border-gray-200 dark:border-white/[0.1] text-sm text-gray-700 dark:text-gray-300">
              <div>
                Page {page} of {totalPages} • Showing {(page - 1) * limit + 1}–
                {Math.min(page * limit, code.length + (page - 1) * limit)}{" "}
                Coupon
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
      </div>
    </>
  );
}
