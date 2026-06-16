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
import { BarChartSkeleton } from "../common/ChartSkeleton";
import { useEffect } from "react";

export default function NewAndTotalRestaurant() {
  const { restaurantId } = useAuth();
  const { restaurantLoading, range1, setRange1, data, fetchData } =
    useAdminDashboard();

  if (restaurantLoading) {
    return (
      <div className="w-full h-[500px] flex justify-center items-center">
        <BarChartSkeleton />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="w-full h-[500px] flex justify-center items-center text-gray-500 dark:text-gray-400">
        No Data Found
      </div>
    );
  }

  // Fetch only once when mounted if no data
  useEffect(() => {
    if (!restaurantId && !data?.length) {
      fetchData(range1);
    }
  }, []);

  // Handle dropdown change
  const handleRangeChange = (value: "day" | "month" | "year") => {
    setRange1(value);
    fetchData(value);
  };

  return (
    <div className="w-full h-[500px] rounded-2xl ">
      <div className="flex justify-end items-center mb-4">
        <select
          value={range1}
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

      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="label" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar
            dataKey="newRestaurants"
            fill="#3b82f6"
            name="New Restaurants"
            radius={[6, 6, 0, 0]}
          />
          <Bar
            dataKey="totalRestaurants"
            fill="#10b981"
            name="Total Restaurants"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
