import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  FetchAllRestaurantData,
  fetchNewUsersData,
  FetchTotalOrders,
  newFetchAllRestaurantData,
  topSellingRestaurant,
} from "../components/Api/DashboardApi";
import { useAuth } from "./AuthProvider";

type RangeType = "day" | "month" | "year";

type RestaurantData = {
  _id: {
    day?: number;
    month?: number;
    year: number;
  };
  count: number;
};

type DashboardRestoEntry = {
  label: string;
  newRestaurants: number;
  totalRestaurants: number;
};

type restaurant = {
  totalRestaurants: number;
  pending: number;
  approved: number;
  rejected: number;
};

type AdminContextType = {
  loading: boolean;
  error: string | null;
  data: DashboardRestoEntry[];
  range1: string;
  fetchData: (range1: RangeType) => Promise<void>;
  setRange1: React.Dispatch<React.SetStateAction<RangeType>>;
  formattedUsers: { label: string; count: number }[];
  range2: string;
  setRange2: React.Dispatch<React.SetStateAction<RangeType>>;
  fetchNewUsers: (range2: RangeType) => Promise<void>;
  range3: RangeType;
  setRange3: React.Dispatch<React.SetStateAction<RangeType>>;
  totalOrders: { label: string; count: number }[];
  fetchAllOrders: (range3: RangeType) => Promise<void>;
  range4: string;
  setRange4: React.Dispatch<React.SetStateAction<string>>;
  fetchTopSellingRestaurants: (range4: string) => Promise<void>;
  topSellingRestaurants: { label: string; count: number }[];
  restaurantAdminState: restaurant | null;
  restaurantLoading: boolean;
  loadingUser: boolean;
  orderLoading: boolean;
  restaurantId: string | null;
};

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider = ({ children }: { children: ReactNode }) => {
  const { role, restaurantId } = useAuth();

  const [restaurantAdminState, setRestaurantStats] =
    useState<restaurant | null>(null);

  const [data, setData] = useState<DashboardRestoEntry[]>([]);
  const [restaurantLoading, setRestaurantLoading] = useState(false);
  const [range1, setRange1] = useState<RangeType>("day");

  const [formattedUsers, setFormattedUsers] = useState<
    { label: string; count: number }[]
  >([]);
  const [loadingUser, setLoadingUser] = useState(false);
  const [range2, setRange2] = useState<RangeType>("day");

  const [range3, setRange3] = useState<RangeType>("day");
  const [orderLoading, setOrderLoading] = useState(false);
  const [totalOrders, setTotalOrders] = useState<
    { label: string; count: number }[]
  >([]);

  const [range4, setRange4] = useState<string>("day");
  const [topSellingRestaurants, setTopSellingRestaurants] = useState<
    { label: string; count: number }[]
  >([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Get Restaurant card Data api
  const getResto = async () => {
    setLoading(true);
    try {
      const data = await FetchAllRestaurantData();
      setRestaurantStats(data);
    } catch (error) {
      console.error("Error fetching restaurant stats:", error);
    } finally {
      setLoading(false);
    }
  };

  // New and All Restaurant with Range Api
  const fetchData = async (range1: RangeType) => {
    setRestaurantLoading(true);

    if (role !== "admin") {
      setError("Access Denied: Only admins can view this data.");
      return;
    }

    try {
      const response = await newFetchAllRestaurantData(range1);
      const { newRestaurants, totalRestaurants } = response.data;

      const formatted: DashboardRestoEntry[] = newRestaurants.map(
        (item: RestaurantData) => {
          const { day, month, year } = item._id;
          let label = "";

          if (range1 === "day") {
            label = `${day}/${month}/${year}`;
          } else if (range1 === "month") {
            label = `${month}/${year}`;
          } else {
            label = `${year}`;
          }

          return {
            label,
            newRestaurants: item.count,
            totalRestaurants,
          };
        }
      );
      setData(formatted);
      setError(null);
    } catch (err: any) {
      console.error("Error fetching restaurants:", err);
      setError(err.message || "Failed to fetch data");
    } finally {
      setRestaurantLoading(false);
    }
  };

  // Fetch New User Data with Range Api
  const fetchNewUsers = async (range2: RangeType) => {
    setLoadingUser(true);
    if (role !== "admin") {
      setError("Access Denied: Only admins can view this data.");
      return;
    }
    try {
      const response = await fetchNewUsersData(range2);
      const users = response.data;

      const formatted = users.map((item: any) => {
        const { day, month, year } = item._id;
        let label = "";
        if (range2 === "day" && day && month && year) {
          label = `${day}/${month}/${year}`;
        } else if (range2 === "month" && month && year) {
          label = `${month}/${year}`;
        } else if (range2 === "year" && year) {
          label = `${year}`;
        } else {
          label = "";
        }
        return {
          label,
          count: item.count,
        };
      });

      setFormattedUsers(formatted);
      setError(null);
    } catch (err: any) {
      console.error("Error fetching new users:", err);
      setError(err.message || "Failed to fetch new users");
    } finally {
      setLoadingUser(false);
    }
  };

  // fetch all orderData api
  const fetchAllOrders = async (range3: RangeType) => {
    setOrderLoading(true);
    if (role !== "admin") {
      setError("Access Denied: Only admins can view this data.");
      return;
    }
    try {
      const response = await FetchTotalOrders(range3);
      const orders = response?.data?.orders || [];

      const formatted = orders.map((item: any) => {
        const { day, month, year } = item._id;
        let label = "";

        if (range3 === "day") label = `${day}/${month}/${year}`;
        else if (range3 === "month") label = `${month}/${year}`;
        else label = `${year}`;

        return {
          label,
          orderCount: item.orderCount,
          avgOrderValue: item.totalRevenue / item.orderCount,
        };
      });

      setTotalOrders(formatted);
    } catch (err: any) {
      console.error("Error fetching order:", err);
      setError(err.message || "Failed to fetch new users");
    } finally {
      setOrderLoading(false);
    }
  };

  // fetch Top Selling Restaurants Api
  const fetchTopSellingRestaurants = async (range4: string) => {
    if (role !== "admin") {
      setError("Access Denied: Only admins can view this data.");
      return;
    }
    try {
      const res = await topSellingRestaurant(range4);
      if (res) {
        const formatted = res.map((item: any) => {
          let label = "";

          if (range4 === "day") {
            label = `${item.day}/${item.month}/${item.year}`;
          } else if (range4 === "month") {
            const monthName = new Date(
              item.year,
              item.month - 1
            ).toLocaleString("default", { month: "short" });
            label = `${monthName} ${item.year}`;
          } else if (range4 === "year") {
            label = `${item.year}`;
          }

          return {
            label,
            restaurantName: item.restaurantName,
            totalSales: item.totalSales,
          };
        });

        console.log("Formatted top-selling restaurants:", formatted);
        setTopSellingRestaurants(formatted);
      }
    } catch (err) {
      console.error("Error fetching top selling restaurants:", err);
    }
  };

  useEffect(() => {
    if (!role) return;
    if (role === "admin" && restaurantId) {
      getResto();
      fetchData(range1);
      fetchNewUsers(range2);
      fetchAllOrders(range3);
      fetchTopSellingRestaurants(range4);
    }
  }, [role, restaurantId]);

  return (
    <AdminContext.Provider
      value={{
        data,
        restaurantId,
        fetchData,
        setRange1,
        range1,
        fetchNewUsers,
        formattedUsers,
        range2,
        setRange2,
        fetchAllOrders,
        totalOrders,
        range3,
        setRange3,
        setRange4,
        range4,
        fetchTopSellingRestaurants,
        topSellingRestaurants,
        error,
        loading,
        restaurantAdminState,
        restaurantLoading,
        loadingUser,
        orderLoading,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdminDashboard = () => {
  const context = useContext(AdminContext);
  if (!context)
    throw new Error("useDashboard must be used inside DashboardProvider");
  return context;
};
