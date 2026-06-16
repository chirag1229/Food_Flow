import Chart from "react-apexcharts";
import { useDashboard } from "../../context/DashboardContext";
import { DonutChartSkeleton } from "../../components/common/ChartSkeleton";
import { useAuth } from "../../context/AuthProvider";
import { useEffect } from "react";

const OrdersByCategory = () => {
  const { restaurantId } = useAuth();
  const {
    categoryLabels,
    categorySeries,
    range6,
    setRange6,
    getOrdersByCategory,
    categoryLoading,
  } = useDashboard();

  if (categoryLoading) {
    return (
      <div className="w-full h-[500px] flex justify-center items-center">
        <DonutChartSkeleton />
      </div>
    );
  }

  if (!categoryLabels || categorySeries.length === 0) {
    return (
      <div className="w-full h-[90px] flex justify-center items-center text-gray-500 dark:text-gray-400">
        No Data Found
      </div>
    );
  }

  useEffect(() => {
    if (restaurantId && !categorySeries?.length) {
      getOrdersByCategory(restaurantId, range6);
    }
  }, []);

  const handleRangeChange = (value: "day" | "month" | "year") => {
    setRange6(value);
    if (restaurantId) {
      getOrdersByCategory(restaurantId, value);
    }
  };

  const options: ApexCharts.ApexOptions = {
    chart: {
      type: "donut",
    },
    labels: categoryLabels,
    legend: {
      position: "bottom",
    },
    dataLabels: {
      enabled: true,
    },
    plotOptions: {
      pie: {
        donut: {
          labels: {
            show: true,
            total: {
              show: true,
              label: "Total Orders",
              formatter: (w) => {
                return w.globals.seriesTotals
                  .reduce((a: number, b: number) => a + b, 0)
                  .toString();
              },
            },
          },
        },
      },
    },
  };

  return (
    <div className="rounded-2xl p-4">
      {/* Range selector */}
      <div className="flex justify-end mb-4">
        <select
          value={range6}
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
        series={categorySeries}
        type="donut"
        height={350}
      />
    </div>
  );
};

export default OrdersByCategory;
