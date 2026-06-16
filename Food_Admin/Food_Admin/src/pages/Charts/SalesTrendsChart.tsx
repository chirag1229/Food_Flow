import Chart from "react-apexcharts";
import { useDashboard } from "../../context/DashboardContext";
import { LineChartSkeleton } from "../../components/common/ChartSkeleton";
import { useAuth } from "../../context/AuthProvider";
import { useEffect } from "react";

const SalesTrendsChart = () => {
  const { restaurantId } = useAuth();
  const { salesData, range, setRange, salesLoading, fetchSales } =
    useDashboard();

  useEffect(() => {
    if (restaurantId && !salesData?.length) {
      fetchSales(range);
    }
  }, [restaurantId, range]);

  const handleRangeChange = (value: "day" | "month" | "year") => {
    setRange(value);
    if (restaurantId) {
      fetchSales(value);
    }
  };

  if (salesLoading) {
    return (
      <div className="w-full h-[500px] flex justify-center items-center">
        <LineChartSkeleton />
      </div>
    );
  }

  if (!salesData || salesData.length === 0) {
    return (
      <div className="w-full h-[90px] flex justify-center items-center text-gray-500 dark:text-gray-400">
        No Sale Data Available
      </div>
    );
  }

  // Prepare chart data
  const chartData = {
    series: [
      {
        name: "Total Sales",
        data: salesData.map((d) => d.totalSales),
      },
    ],
    options: {
      chart: {
        type: "area",
        toolbar: { show: false },
      },
      xaxis: {
        categories: salesData.map((d) => d.label),
        labels: {
          style: {
            colors: "#A0AEC0",
          },
        },
      },
      dataLabels: { enabled: false },
      stroke: { curve: "smooth" },
      fill: {
        type: "gradient",
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.7,
          opacityTo: 0.2,
        },
      },
      tooltip: {
        y: {
          formatter: (val: number) => `₹${val.toLocaleString()}`,
        },
      },
      grid: {
        borderColor: "#2D3748",
      },
    },
  };

  return (
    <div className="w-full">
      {/* Dropdown to select range */}
      <div className="flex justify-end mb-4">
        <select
          value={range}
          onChange={(e) =>
            handleRangeChange(e.target.value as "day" | "month" | "year")
          }
          className="px-3 py-2 border border-gray-300 rounded-lg text-gray-700 dark:bg-gray-800 dark:text-white dark:border-gray-600"
        >
          <option value="day">Daily</option>
          <option value="month">Monthly</option>
          <option value="year">Yearly</option>
        </select>
      </div>

      {/* Chart */}
      <Chart
        options={chartData.options}
        series={chartData.series}
        type="area"
        height={365}
      />
    </div>
  );
};

export default SalesTrendsChart;
