import axios from "axios";
import {
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Edit,
  Search,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";
import { API_URL } from "../../components/Server/Server";
import { useAlert } from "../../context/AlertContext";
import { fetchAllOrder } from "../../components/Api/OrderApi";
import { RadialSpinner } from "../../components/common/Loading";
import { formatCurrency } from "../../components/Utiles/Currency";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { useAuth } from "../../context/AuthProvider";
import { Order, OrderStatus } from "./interface";

// Type definitions
const STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "preparing",
  "out-for-delivery",
  "delivered",
  "cancelled",
];

const OrderTable1 = () => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"All" | OrderStatus>("All");
  const [order, setOrder] = useState<Order[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [orderStatus, setOrderStatus] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");
  const { showAlert } = useAlert();
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalOrders, setTotalOrders] = useState(0);
  const [limit] = useState(10);
  const [grandTotal, setGrandTotal] = useState(0);

  const [updating, setUpdating] = useState(false);
  const { restaurantId, token } = useAuth();

  const [debounceTimer, setDebounceTimer] = useState<number | null>(null);

  const orderFlow = [
    "pending",
    "confirmed",
    "preparing",
    "on the way",
    "delivered",
  ];

  const paymentFlow = ["pending", "paid"];

  // Reusable function to fetch orders
  const fetchOrders = async () => {
    const restaurantId = localStorage.getItem("restaurantId");
    if (!restaurantId) {
      showAlert("error", "Restaurant not found");
      return;
    }

    try {
      const res = await fetchAllOrder(
        restaurantId,
        search,
        page,
        limit,
        status === "All" ? "" : status,
        paymentStatus
      );

      setOrder(res.data.orders as Order[]);
      setGrandTotal(res.data.grandTotal);
      setTotalPages(res.data.totalPages || 1);
      setTotalOrders(res.data.total || 0);
    } catch (error) {
      console.error("Failed to fetch orders:", error);
      showAlert("error", "Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  // Fetch orders on mount and when dependencies change
  useEffect(() => {
    setLoading(true);
    if (debounceTimer) clearTimeout(debounceTimer);

    const timer = setTimeout(() => {
      fetchOrders();
    }, 1000);

    setDebounceTimer(timer);

    return () => clearTimeout(timer);
  }, [search, page, status, paymentStatus]);

  // Update order and payment status
  const handleUpdateStatus = async () => {
    if (!selectedOrder) return;

    if (!restaurantId) {
      showAlert("error", "Restaurant not found");
      return;
    }

    try {
      setUpdating(true);
      const res = await axios.put(
        `${API_URL}/order/update-status/${selectedOrder._id}`,
        { orderStatus, paymentStatus },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      console.log("|testing update order :", res.data);

      showAlert("success", "Order updated successfully");
      setIsModalOpen(false);
      setSelectedOrder(null);

      // Refresh orders after update
      await fetchOrders();
    } catch (error) {
      console.error("Failed to update order:", error);
      showAlert("error", "Failed to update order");
    } finally {
      setUpdating(false);
    }
  };

  // Edit Order Status
  const handleEditClick = (order: Order) => {
    setSelectedOrder(order);
    setOrderStatus(order.orderStatus);
    setPaymentStatus(order.paymentStatus);
    setIsModalOpen(true);
  };

  // Pagination Controls
  const handlePrevPage = () => setPage((prev) => Math.max(prev - 1, 1));
  const handleNextPage = () =>
    setPage((prev) => Math.min(prev + 1, totalPages));

  return (
    <>
      <PageBreadcrumb pageTitle="Order Table" />
      <div className="p-4 md:p-6 overflow-hidden rounded-xl dark:border-white/[0.05] dark:bg-white/[0.03]">
        {/* Header */}
        <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h1 className="text-lg font-semibold text-gray-800 dark:text-white">
            Orders
          </h1>
          <div className="flex flex-col md:flex-row gap-2 md:items-center">
            <div className="relative">
              <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-700 dark:text-gray-500"></span>
              <input
                type="text"
                placeholder="Search by customer, order, status"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="pl-10 border border-gray-300 w-full md:w-72 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700 px-3 py-2 pr-8 text-sm shadow-sm text-gray-700"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as any)}
              className="border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700 px-3 py-2 text-sm shadow-sm text-gray-700"
            >
              <option value="All">All Orders</option>
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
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
                    Items
                  </th>
                  <th className="px-5 py-4 text-md text-gray-700 dark:text-gray-500">
                    Amount
                  </th>
                  <th className="px-5 py-4 text-md text-gray-700 dark:text-gray-500">
                    Payment Type
                  </th>
                  <th className="px-5 py-4 text-md text-gray-700 dark:text-gray-500">
                    Order Status
                  </th>
                  <th className="px-5 py-4 text-md text-gray-700 dark:text-gray-500">
                    Payment Status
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
                        text="Loading Orders..."
                      />
                    </td>
                  </tr>
                ) : order && order.length > 0 ? (
                  order.map((orderItem, index) => (
                    <tr
                      key={orderItem._id}
                      className="border-b border-gray-100 dark:border-white/[0.05] hover:bg-gray-50 dark:hover:bg-white/[0.02]"
                    >
                      <td className="px-4 py-3 whitespace-nowrap text-md text-gray-700 dark:text-gray-300">
                        {(page - 1) * limit + index + 1}
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-semibold text-md text-gray-700 dark:text-gray-300">
                          {orderItem?.orderNumber || orderItem._id}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-semibold text-md text-gray-700 dark:text-gray-300">
                          {new Date(orderItem?.createdAt).toLocaleDateString()}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-medium text-md text-gray-700 dark:text-gray-300">
                          {orderItem?.deliveryAddress?.FullName || "N/A"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-col gap-1">
                          {orderItem.items.map((it: any, i: number) => (
                            <span
                              key={i}
                              className="font-semibold text-md text-gray-700 dark:text-gray-300"
                            >
                              {it.FullName || it.menuItemId?.name || "Unknown"}{" "}
                              × {it.quantity}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-semibold text-md text-gray-700 dark:text-gray-300">
                          {formatCurrency(
                            orderItem?.totalAmount ||
                              orderItem?.cartId?.totalAmount ||
                              0
                          )}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-semibold text-md text-gray-700 dark:text-gray-300">
                          {orderItem?.paymentMethod || "N/A"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`font-semibold text-md ${
                            orderItem?.orderStatus?.toLowerCase() ===
                            "cancelled"
                              ? "text-red-500"
                              : orderItem?.orderStatus?.toLowerCase() ===
                                "delivered"
                              ? "text-green-700"
                              : "text-gray-700 dark:text-gray-300"
                          }`}
                        >
                          {orderItem?.orderStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-sm border ${
                            orderItem?.paymentStatus === "paid"
                              ? "bg-green-300 text-green-700 border-green-600"
                              : orderItem?.paymentStatus === "pending"
                              ? "bg-yellow-200 text-amber-700 border-amber-200"
                              : orderItem?.paymentStatus === "failed"
                              ? "bg-rose-50 text-rose-700 border-rose-200"
                              : "bg-gray-50 text-gray-700 border-gray-200"
                          }`}
                        >
                          {orderItem?.paymentStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-center">
                          {orderItem?.orderStatus?.toLowerCase() ===
                          "delivered" ? (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          ) : orderItem?.orderStatus?.toLowerCase() ===
                            "cancelled" ? (
                            <XCircle className="w-5 h-5 text-red-500" />
                          ) : (
                            <button
                              onClick={() => handleEditClick(orderItem)}
                              className="text-md flex items-center text-gray-700 dark:text-gray-300 hover:text-blue-500"
                            >
                              <Edit className="w-5 h-5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={10} className="text-center py-6 text-gray-500">
                      No data found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            {!loading && order.length > 0 && (
              <div className="font-semibold">
                <div className="flex items-center justify-start gap-6 px-5 py-4">
                  <span className="text-gray-800 dark:text-gray-200">
                    Delivered Orders Total:
                  </span>
                  <span className="text-gray-800 dark:text-gray-200">
                    {formatCurrency(grandTotal || 0)}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Pagination Controls */}
        <div className="flex flex-col sm:flex-row sm:justify-between items-center gap-4 px-4 pt-6 border-t border-gray-200 dark:border-white/[0.1] text-sm text-gray-700 dark:text-gray-300">
          <div>
            Page {page} of {totalPages} • Showing &nbsp;
            {Math.min(page * limit, totalOrders)} of {totalOrders} Orders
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
              disabled={page === totalPages || order.length < limit}
              className={`inline-flex items-center px-3 py-2 text-sm font-medium rounded-lg border transition-colors ${
                page === totalPages || order.length < limit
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

      {/* Update Modal */}
      {isModalOpen && selectedOrder && (
        <div className="fixed inset-0 bg-black/90 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white/[0.02] dark:border-white/[0.05] dark:bg-white/[0.03] p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300">
              Update Order
            </h2>

            <label className="block mb-2 text-sm text-md text-gray-700 dark:text-gray-300">
              Order Status
            </label>
            <select
              value={orderStatus}
              onChange={(e) => setOrderStatus(e.target.value)}
              className="w-full border p-2 mb-4 border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700"
            >
              {orderFlow.map((status) => {
                const isPastOrCurrent =
                  orderFlow.indexOf(status) <=
                  orderFlow.indexOf(selectedOrder.orderStatus);

                return (
                  <option
                    key={status}
                    value={status}
                    disabled={isPastOrCurrent}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                    {status === selectedOrder.orderStatus ? " (Current)" : ""}
                  </option>
                );
              })}
            </select>

            <label className="block mb-2 text-sm text-md text-gray-700 dark:text-gray-300">
              Payment Status
            </label>
            <select
              value={paymentStatus}
              onChange={(e) => setPaymentStatus(e.target.value)}
              className="w-full border p-2 mb-4 border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700"
            >
              {paymentFlow.map((status) => {
                const isPastOrCurrent =
                  paymentFlow.indexOf(status) <=
                  paymentFlow.indexOf(selectedOrder.paymentStatus);

                return (
                  <option
                    key={status}
                    value={status}
                    disabled={isPastOrCurrent}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                    {status === selectedOrder.paymentStatus ? " (Current)" : ""}
                  </option>
                );
              })}
            </select>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  setSelectedOrder(null);
                }}
                className="px-4 py-2 bg-gray-300 rounded"
                disabled={updating}
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateStatus}
                className="px-4 py-2 bg-blue-500 text-white rounded flex items-center justify-center min-w-[90px]"
                disabled={updating}
              >
                {updating ? (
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
                    Updating...
                  </span>
                ) : (
                  "Update"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default OrderTable1;
