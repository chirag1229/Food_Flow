import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import {
  fetchDashboardStats,
  FetchMostSaleItems,
  fetchPaymentType,
  fetchSalesTrends,
  FetchTopSaleCategory,
} from "../components/Api/DashboardApi";
import { useAuth } from "./AuthProvider";

type GeneralStats = {
  totalMenus: number;
  totalCategories: number;
  totalOrders: number;
  totalItems: number;
};

export interface TopSellingItem {
  name: string;
  totalSold: number;
}

type DashboardRestoEntry = {
  label: string;
  newRestaurants: number;
  totalRestaurants: number;
};

type DashboardContextType = {
  stats: GeneralStats | null;
  loading: boolean;
  paymentLoading: boolean;
  range: string;
  salesData: any[];
  fetchSales: (range: string) => Promise<void>;
  setRange: React.Dispatch<React.SetStateAction<string>>;
  error: string | null;
  labels: any;
  series: any;
  items: TopSellingItem[];
  fetchTopSelling: (restaurantId: string, range7: string) => Promise<void>;
  fetchPayments: (restaurantId: string, range5: string) => Promise<void>;
  categoryLabels: string[];
  categorySeries: number[];
  refresh: () => Promise<void>;
  data: DashboardRestoEntry[];
  range1: string;
  range5: string;
  range6: string;
  setRange6: React.Dispatch<React.SetStateAction<string>>;
  setRange5: React.Dispatch<React.SetStateAction<string>>;
  fetchData: (range1: string) => Promise<void>;
  getOrdersByCategory: (restaurantId: string, range6: string) => Promise<void>;
  range7?: string;
  setRange7?: React.Dispatch<React.SetStateAction<string>>;
  categoryLoading: boolean;
  itemsLoading?: boolean;
  salesLoading: boolean;
};

const DashboardContext = createContext<DashboardContextType | undefined>(
  undefined
);

export const DashboardProvider = ({ children }: { children: ReactNode }) => {
  const { role, restaurantId } = useAuth();
  const [stats, setStats] = useState<GeneralStats | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  //Sale Chart State
  const [salesData, setSalesData] = useState<any[]>([]);
  const [salesLoading, setSalesLoading] = useState(false);
  const [range, setRange] = useState("day");

  //Payment Chart State
  const [series, setSeries] = useState<number[]>([]);
  const [labels, setLabels] = useState<string[]>([]);
  const [range5, setRange5] = useState<string>("day");
  const [paymentLoading, setPaymentLoading] = useState(false);

  // top Seling Items State
  const [items, setItems] = useState<TopSellingItem[]>([]);
  const [itemsLoading, setItemsLoading] = useState(false);
  const [range7, setRange7] = useState<string>("day");

  // top Selling Category
  const [categoryLabels, setCategoryLabels] = useState<string[]>([]);
  const [categorySeries, setCategorySeries] = useState<number[]>([]);
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [range6, setRange6] = useState<string>("day");

  // restaurant Admin api
  const getData = async () => {
    const restaurantId = localStorage.getItem("restaurantId");
    setLoading(true);
    try {
      if (restaurantId) {
        const data = await fetchDashboardStats(restaurantId);
        setStats(data);
      }
    } catch (err: any) {
      setError(err.message || "Failed to load dashboard stats");
    } finally {
      setLoading(false);
    }
  };

  //Sale Chart State
  const fetchSales = async (range: string) => {
    setSalesLoading(true);
    if (!restaurantId) {
      return;
    }

    try {
      const TrendData = await fetchSalesTrends({ restaurantId, range });

      if (TrendData && Array.isArray(TrendData)) {
        setSalesData(TrendData);
      } else {
        setSalesData([]);
      }
    } catch (err) {
      console.error("Error fetching sales data:", err);
      setSalesData([]);
    } finally {
      setSalesLoading(false);
    }
  };

  //Payment Chart State
  const fetchPayments = async (restaurantId: string, range5: string) => {
    setPaymentLoading(true);
    if (!restaurantId) {
      return;
    }
    try {
      const paymentData = await fetchPaymentType({ restaurantId, range5 });

      setSeries(paymentData.map((d: any) => d.count));
      setLabels(
        paymentData.map((d: any) => `${d.paymentMethod} (${d.period})`)
      );
    } catch (error) {
      console.error("Error fetching payment stats", error);
    } finally {
      setPaymentLoading(false);
    }
  };

  // top Seling Item APi
  const fetchTopSelling = async (restaurantId: string, range7: string) => {
    setItemsLoading(true);
    if (!restaurantId) return;
    try {
      const res = await FetchMostSaleItems({ restaurantId, range7 });

      if (res.success) {
        setItems(res.data || []);
      } else {
        setItems([]);
      }
    } catch (error) {
      console.error("Error fetching top-selling items:", error);
      setItems([]);
    } finally {
      setItemsLoading(false);
    }
  };

  // fetch topSale Category
  const getOrdersByCategory = async (restaurantId: string, range6: string) => {
    if (!restaurantId) return;
    setCategoryLoading(true);
    try {
      const res = await FetchTopSaleCategory(restaurantId, range6);

      const data = res.data;

      const labels = data.map((d: any) => {
        if (typeof d._id === "object") {
          return d._id.date
            ? `${d._id.category} (${d._id.date})`
            : d._id.category;
        }
        return d._id;
      });

      const series = data.map((d: any) => d.totalOrders);

      setCategoryLabels(labels);
      setCategorySeries(series);
    } catch (err) {
      console.error("Error fetching orders by category", err);
    } finally {
      setCategoryLoading(false);
    }
  };

  useEffect(() => {
    if (!role) return;

    if (role === "restaurant" && restaurantId) {
      getData();
      fetchSales(restaurantId);
      fetchPayments(restaurantId, "day");
      fetchTopSelling(restaurantId, "day");
      getOrdersByCategory(restaurantId, "day");
    }
  }, [role, restaurantId]);

  return (
    <DashboardContext.Provider
      value={{
        stats,
        loading,
        error,
        refresh: getData,
        salesData,
        range,
        setRange,
        fetchSales,
        labels,
        series,
        fetchPayments,
        setRange5,
        range5,
        fetchTopSelling,
        range7,
        setRange7,
        items,
        categoryLabels,
        categorySeries,
        data: [],
        range1: "day",
        fetchData: async () => {},
        paymentLoading,
        range6,
        setRange6,
        getOrdersByCategory,
        categoryLoading,
        itemsLoading,
        salesLoading,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context)
    throw new Error("useDashboard must be used inside DashboardProvider");
  return context;
};
