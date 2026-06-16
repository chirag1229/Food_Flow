import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend,
} from "recharts";
import { useAdminDashboard } from "../../context/AdminContext";
import { DonutChartSkeleton } from "../common/ChartSkeleton";
import { useEffect } from "react";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function NewUsersPieChart() {
  const {
    loadingUser,
    formattedUsers,
    range2,
    setRange2,
    fetchNewUsers,
    restaurantId,
  } = useAdminDashboard();

  useEffect(() => {
    if (restaurantId && !formattedUsers?.length) {
      fetchNewUsers(range2);
    }
  }, []);

  const handleRangeChange = (value: "day" | "month" | "year") => {
    setRange2(value);
  };

  if (loadingUser) {
    return (
      <div className="w-full h-[500px] flex justify-center items-center">
        <DonutChartSkeleton />
      </div>
    );
  }

  if (!formattedUsers || formattedUsers.length === 0) {
    return (
      <div className="w-full h-[500px] flex justify-center items-center text-gray-500 dark:text-gray-400">
        No User Found
      </div>
    );
  }

  return (
    <div className="w-full h-[500px] p-4 rounded-2xl">
      {/* Range Selector */}
      <div className="flex justify-end items-center mb-2">
        <select
          value={range2}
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
        <PieChart>
          <Pie
            data={formattedUsers}
            dataKey="count"
            nameKey="label"
            cx="50%"
            cy="50%"
            outerRadius={150}
            label
          >
            {formattedUsers.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
