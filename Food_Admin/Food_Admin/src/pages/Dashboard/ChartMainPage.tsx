import NewAndTotalRestaurant from "../../components/AdminMain/NewAndTotalRestaurant";
import OrdersChart from "../../components/AdminMain/OrdersChart";
import TopSellingRestaurantsChart from "../../components/AdminMain/TopSellingRestaurantsChart";
import UserNewBarChart from "../../components/AdminMain/UserNewBarChart ";
import ComponentCard from "../../components/common/ComponentCard";
import EcommerceMetrics from "../../components/AdminMain/EcommerceMetrics";
import { useAuth } from "../../context/AuthProvider";
import SalesTrendsChart from "../Charts/SalesTrendsChart";
import TopSaleCategory from "../Charts/TopSaleCategory";
import TopSellingItemsChart from "../Charts/TopSellingItemsChart";

export default function ChartMainPage() {
  const { role } = useAuth();
  return (
    <>
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        {/* Metrics full width - visible to all */}
        <div className="col-span-12">
          <EcommerceMetrics />
        </div>

        {/* Check role */}
        {role === "restaurant" && (
          <>
            {/* Line chart */}
            <div className="col-span-12 xl:col-span-12">
              <ComponentCard title="Total Sale">
                <SalesTrendsChart />
              </ComponentCard>
            </div>

            {/* Top Selling Items chart */}
            <div className="col-span-12 xl:col-span-6">
              <ComponentCard title="Top Sale Items">
                <TopSellingItemsChart />
              </ComponentCard>
            </div>

            {/* Top sale Category chart */}
            <div className="col-span-12 xl:col-span-6">
              <ComponentCard title="Top Sale Category">
                <TopSaleCategory />
              </ComponentCard>
            </div>
          </>
        )}

        {/* Super Admin  Chart Component */}
        {role === "admin" && (
          <>
            <div className="col-span-12 xl:col-span-6">
              <ComponentCard title="Top Selling Restaurants">
                <TopSellingRestaurantsChart />
              </ComponentCard>
            </div>
            <div className="col-span-12 xl:col-span-6">
              <ComponentCard title="Total User">
                <UserNewBarChart />
              </ComponentCard>
            </div>

            <div className="col-span-12 xl:col-span-6">
              <ComponentCard title="Total Restaurants">
                <NewAndTotalRestaurant />
              </ComponentCard>
            </div>
            <div className="col-span-12 xl:col-span-6">
              <ComponentCard title="Total Restaurants Sale ">
                <OrdersChart />
              </ComponentCard>
            </div>
          </>
        )}
      </div>
    </>
  );
}
