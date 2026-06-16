import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { useAuth } from "../../context/AuthProvider";
import { useAdminDashboard } from "../../context/AdminContext";
import { BarChartSkeleton } from "../common/ChartSkeleton";
import { useEffect } from "react";

export default function RestaurantSalesChart() {
  const { restaurantId } = useAuth();
  const {
    range4,
    setRange4,
    loading,
    topSellingRestaurants,
    fetchTopSellingRestaurants,
  } = useAdminDashboard();

  if (loading) {
    return (
      <div className="w-full h-[500px] flex justify-center items-center">
        <BarChartSkeleton />
      </div>
    );
  }

  if (!topSellingRestaurants || topSellingRestaurants.length === 0) {
    return (
      <div className="w-full h-[500px] flex justify-center items-center text-gray-500 dark:text-gray-400">
        No Data Found
      </div>
    );
  }

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-md p-3 border border-gray-200 dark:border-gray-700">
          <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
            {data.restaurantName}
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            Sales: ₹{data.totalSales}
          </p>
        </div>
      );
    }
    return null;
  };

  // Fetch only once when mounted if no data
  useEffect(() => {
    if (restaurantId && !topSellingRestaurants?.length) {
      fetchTopSellingRestaurants(range4);
    }
  }, []);

  const handleRangeChange = (value: "day" | "month" | "year") => {
    setRange4(value);
    fetchTopSellingRestaurants(value);
  };

  return (
    <div className="p-4 rounded-2xl">
      <div className="flex justify-end items-center mb-2">
        <select
          value={range4}
          onChange={(e) =>
            handleRangeChange(e.target.value as "day" | "month" | "year")
          }
          className="p-2 border rounded-md dark:bg-gray-800 dark:text-white"
        >
          <option value="day">Day</option>
          <option value="month">Month</option>
          <option value="year">Year</option>
        </select>
      </div>

      <ResponsiveContainer width="100%" height={420}>
        <BarChart data={topSellingRestaurants || []}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="label" />
          <YAxis />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="totalSales" fill="#4F46E5" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
