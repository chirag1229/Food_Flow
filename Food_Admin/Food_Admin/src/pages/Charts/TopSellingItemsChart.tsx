import Chart from "react-apexcharts";
import { useDashboard } from "../../context/DashboardContext";
import { BarChartSkeleton } from "../../components/common/ChartSkeleton";
import { useAuth } from "../../context/AuthProvider";

const TopSellingItemsChart = () => {
  const { restaurantId } = useAuth();
  const { items, loading, setRange7, range7, fetchTopSelling } = useDashboard();

  if (loading) {
    return (
      <div className="w-full h-[500px] flex justify-center items-center">
        <BarChartSkeleton />
      </div>
    );
  }

  if (!items || items.length === 0) {
    return (
      <div className="w-full h-[97px] flex justify-center items-center text-gray-500 dark:text-gray-400">
        No Data Found
      </div>
    );
  }

  const handleRangeChange = (value: "day" | "month" | "year") => {
    setRange7?.(value);
    if (restaurantId) {
      fetchTopSelling(restaurantId, value);
    }
  };

 
  let categories: string[] = [];
  let series: ApexAxisChartSeries = [];

  if (range7 === "day") {
    // Day-wise sales for current month
    const days = Array.from(new Set(items.map((d) => d.date.day))).sort(
      (a, b) => a - b
    );
    categories = days.map((d) => `Day ${d}`);

    const itemNames = Array.from(new Set(items.map((d) => d.name)));
    series = itemNames.map((name) => ({
      name,
      data: days.map((day) => {
        const found = items.find((d) => d.name === name && d.date.day === day);
        return found ? found.totalSold : 0;
      }),
    }));
  } else if (range7 === "month") {
    // Show 12 months of current year
    const currentYear = new Date().getFullYear();
    const allMonths = Array.from({ length: 12 }, (_, i) => i + 1);

    categories = allMonths.map((m) =>
      new Date(currentYear, m - 1).toLocaleString("default", { month: "long" })
    );

    const itemNames = Array.from(new Set(items.map((d) => d.name)));

    series = itemNames.map((name) => ({
      name,
      data: allMonths.map((month) => {
        const found = items.find(
          (d) =>
            d.name === name &&
            d.date.month === month &&
            d.date.year === currentYear
        );
        return found ? found.totalSold : 0;
      }),
    }));
  } else if (range7 === "year") {
    // Show multiple years
    const allYears = Array.from(new Set(items.map((d) => d.date.year))).sort(
      (a, b) => a - b
    );

    categories = allYears.map((y) => `${y}`);

    const itemNames = Array.from(new Set(items.map((d) => d.name)));

    series = itemNames.map((name) => ({
      name,
      data: allYears.map((year) => {
        const found = items.find(
          (d) => d.name === name && d.date.year === year
        );
        return found ? found.totalSold : 0;
      }),
    }));
  }

  const options: ApexCharts.ApexOptions = {
    chart: {
      type: "bar",
      stacked: true,
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: true,
        columnWidth: "50%",
        borderRadius: 6,
      },
    },
    dataLabels: {
      enabled: true,
      formatter: (val) => `${val} sold`,
    },
    xaxis: { categories },
    tooltip: {
      shared: true,
      intersect: false,
      y: {
        formatter: (val) => `${val} sales`,
      },
    },
  };

  return (
    <div className="p-4 rounded-2xl text-gray-700">
      {/* Range selector */}
      <div className="flex justify-end mb-4">
        <select
          value={range7}
          onChange={(e) =>
            handleRangeChange(e.target.value as "day" | "month" | "year")
          }
          className="p-2 border rounded-md dark:bg-gray-800 dark:text-white"
        >
          <option value="day">Daily</option>
          <option value="month">Monthly</option>
          <option value="year">Yearly</option>
        </select>
      </div>

      <Chart
        options={options}
        series={series}
        type={range7 === "day" ? "line" : "bar"}
        height={320}
      />
    </div>
  );
};

export default TopSellingItemsChart;
