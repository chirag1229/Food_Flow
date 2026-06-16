import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useAuth } from "../../context/AuthProvider";
import { useAdminDashboard } from "../../context/AdminContext";
import { LineChartSkeleton } from "../common/ChartSkeleton";
import { useEffect } from "react";

export default function OrdersChart() {
  const { restaurantId } = useAuth();
  const { range3, orderLoading, setRange3, totalOrders, fetchAllOrders } =
    useAdminDashboard();

  if (orderLoading) {
    return (
      <div className="w-full h-[500px] flex justify-center items-center">
        <LineChartSkeleton />
      </div>
    );
  }

  if (!totalOrders || totalOrders.length === 0) {
    return (
      <div className="w-full h-[500px] flex justify-center items-center text-gray-500 dark:text-gray-400">
        No User Found
      </div>
    );
  }

  useEffect(() => {
    if (!restaurantId && !totalOrders?.length) {
      fetchAllOrders(range3);
    }
  }, []);

  // Handle dropdown change (fetch immediately)
  const handleRangeChange = (value: "day" | "month" | "year") => {
    setRange3(value);
    fetchAllOrders(value);
  };

  return (
    <div className="w-full h-[500px]">
      {/* Header */}
      <div className="flex justify-end items-center mb-4">
        <select
          value={range3}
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

      {/* Chart */}
      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={totalOrders}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="label" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar
            dataKey="orderCount"
            fill="#3b82f6"
            name="Orders"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
