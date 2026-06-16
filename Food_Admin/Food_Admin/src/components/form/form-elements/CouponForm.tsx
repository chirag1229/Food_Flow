import { Link, useLocation, useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { CreateCoupon, updateCoupon } from "../../Api/CouponApi";
import { useAuth } from "../../../context/AuthProvider";
import { useAlert } from "../../../context/AlertContext";
import PageBreadcrumb from "../../common/PageBreadCrumb";

interface Coupon {
  _id?: string;
  code: string;
  discountType: string;
  discountValue: number;
  minOrderAmount: number;
  expiryDate: string;
}

export default function CouponForm() {
  const { showAlert } = useAlert();
  const { restaurantId } = useAuth();
  const navigate = useNavigate();
  const { state } = useLocation();
  const editingCoupon: Coupon | undefined = state?.coupon;
  const [loading, setLoading] = useState(false);

  // Log editingCoupon to verify initialization
  console.log("Editing coupon:", editingCoupon);

  const [formData, setFormData] = useState({
    code: editingCoupon?.code?.trim() || "",
    discountType: editingCoupon?.discountType || "percentage",
    discountValue: editingCoupon?.discountValue || 0,
    minOrderAmount: editingCoupon?.minOrderAmount || 0,
    expiryDate: editingCoupon?.expiryDate
      ? new Date(editingCoupon.expiryDate)
      : new Date(),
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "discountValue" || name === "minOrderAmount"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!restaurantId) {
      showAlert("error", "Restaurant ID not found");
      return;
    }
    if (!formData.code.trim()) {
      showAlert("error", "Coupon code is required");
      return;
    }
    if (formData.discountValue <= 0) {
      showAlert("error", "Discount value must be greater than 0");
      return;
    }
    if (formData.minOrderAmount < 0) {
      showAlert("error", "Minimum order amount cannot be negative");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        code: formData.code.trim(), // Ensure no leading/trailing spaces
        discountType: formData.discountType,
        discountValue: Number(formData.discountValue),
        minOrderAmount: Number(formData.minOrderAmount),
        expiryDate: formData.expiryDate
          ? new Date(formData.expiryDate).toISOString()
          : null,
      };
      console.log("Submitting payload:", payload);
      if (editingCoupon?._id) {
        console.log("Updating coupon with ID:", editingCoupon._id);
        const res = await updateCoupon(
          restaurantId,
          editingCoupon._id,
          payload
        );
        console.log("Update response:", res);
        if (res.success) {
          showAlert("success", "Coupon updated successfully");
          navigate("/coupon-code", { state: { refresh: true } });
        } else {
          showAlert("error", res.message || "Failed to update coupon");
        }
      } else {
        console.log("Creating new coupon");
        const res = await CreateCoupon(restaurantId, payload);
        console.log("Create response:", res);
        if (res.success) {
          showAlert("success", "Coupon created successfully");
          navigate("/coupon-code", { state: { refresh: true } });
        } else {
          showAlert("error", res.message || "Failed to create coupon");
        }
      }
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message || err.message || "Server error";
      console.error("Error submitting coupon:", errorMessage);
      showAlert("error", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageBreadcrumb
        pageTitle={editingCoupon ? "Edit Coupon" : "Add New Coupon"}
        parentLinks={[{ name: "Coupon Table", to: "/coupon-code" }]}
      />
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="space-y-6">
          <form
            onSubmit={handleSubmit}
            className="max-w-full mx-auto p-6 bg-white rounded-xl shadow-md space-y-5 dark:bg-white/[0.03]"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300">
                {editingCoupon ? "Edit Coupon" : "Add New Coupon"}
              </h2>
              <Link
                to="/coupon-code"
                className="p-1 rounded-full text-gray-700 dark:text-gray-300 hover:bg-gray-25/3 transition"
                title="Close"
              >
                <X className="w-5 h-5" />
              </Link>
            </div>
            <div className="flex gap-3">
              <div className="w-1/2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Coupon Code
                </label>
                <input
                  type="text"
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700"
                  placeholder="Enter Coupon Code"
                  required
                />
              </div>
              <div className="w-1/2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Discount Type
                </label>
                <select
                  name="discountType"
                  value={formData.discountType}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700"
                  required
                >
                  <option value="percentage">Percentage (%)</option>
                  <option value="flat">Flat (₹)</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-1/2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Discount Value
                </label>
                <input
                  type="number"
                  name="discountValue"
                  value={formData.discountValue}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700 no-spinner"
                  placeholder="Enter Discount Value"
                  required
                  min="0"
                  step="1"
                />
              </div>
              <div className="w-1/2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Minimum Order Amount
                </label>
                <input
                  type="number"
                  name="minOrderAmount"
                  value={formData.minOrderAmount}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700 no-spinner"
                  placeholder="Enter Minimum Order Amount"
                  required
                  min="0"
                  step="1"
                />
              </div>
            </div>
            <div className="w-1/2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Expiry Date
              </label>
              <DatePicker
                selected={formData.expiryDate}
                onChange={(date) =>
                  setFormData({ ...formData, expiryDate: date as Date })
                }
                minDate={new Date()}
                dateFormat="yyyy-MM-dd"
                className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-md 
               dark:bg-gray-800 dark:text-white dark:border-gray-700"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="w-[200px] py-2 mt-4 text-white bg-blue-600 rounded-md hover:bg-blue-700 transition flex items-center justify-center"
                disabled={loading || !formData.code.trim()}
              >
                {loading ? (
                  <span className="flex items-center">
                    <svg
                      className="animate-spin h-4 w-4 mr-2 text-white"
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
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                      />
                    </svg>
                    {editingCoupon ? "Updating..." : "Creating..."}
                  </span>
                ) : editingCoupon ? (
                  "Update Coupon"
                ) : (
                  "Create Coupon"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
