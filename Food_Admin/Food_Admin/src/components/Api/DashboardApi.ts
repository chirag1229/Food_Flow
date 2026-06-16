import axios from "axios";
import { API_URL } from "../Server/Server";
import { authHeader } from "../Utiles/AuthHeader";

// Fetch dashboard statistics restaurant Card Api
export const fetchDashboardStats = async (restaurantId: string) => {
  try {
    const res = await axios.get(
      `${API_URL}/dashboard/stats/${restaurantId}`,
      authHeader()
    );
    return res.data.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || "Failed to fetch dashboard stats"
    );
  }
};

// Sale Data APi
export const fetchSalesTrends = async ({
  restaurantId,
  range,
}: {
  restaurantId: string;
  range: string;
}) => {
  const res = await axios.get(
    `${API_URL}/dashboard/getRestaurantData/${restaurantId}/sales-trends?range=${range}`,
    authHeader()
  );
  return res.data.data || [];
};

// fetch Payment type Api
export const fetchPaymentType = async ({
  restaurantId,
  range5,
}: {
  restaurantId: string;
  range5: string;
}) => {
  const res = await axios.get(
    `${API_URL}/dashboard/payment-method-stats/${restaurantId}?range=${range5}`,
    authHeader()
  );
  return res.data.data;
};

// fetch top Selling items APi
export const FetchMostSaleItems = async ({
  restaurantId,
  range7,
}: {
  restaurantId: string;
  range7: string;
}) => {
  const res = await axios.get(
    `${API_URL}/dashboard/top-selling-items/${restaurantId}?range=${range7}`,
    authHeader()
  );

  return res.data;
};

export const FetchTopSaleCategory = async (
  restaurantId: string,
  range6: string
) => {
  const res = await axios.get(
    `${API_URL}/dashboard/top-selling-category/${restaurantId}?range=${range6}`,
    authHeader()
  );
  return res.data;
};

// Fatch Main Admin Status Card APi
export const FetchAllRestaurantData = async () => {
  try {
    const res = await axios.get(
      `${API_URL}/dashboard/getRestaurantData`,
      authHeader()
    );
    console.log("testing restaurant data :", res.data);

    return res.data.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || "Failed to fetch dashboard stats"
    );
  }
};

// Fatch New and All Restaurant Data with Range Api
export const newFetchAllRestaurantData = async (range1: string) => {
  try {
    const res = await axios.get(
      `${API_URL}/dashboard/newAndAllresto?range=${range1}`,
      authHeader()
    );
    return res.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || "Failed to fetch dashboard stats"
    );
  }
};

// Fatch New User Data with Range Api
export const fetchNewUsersData = async (range2: string) => {
  try {
    const res = await axios.get(
      `${API_URL}/dashboard/new-users?range=${range2}`,
      authHeader()
    );
    return res.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || "Failed to fetch dashboard stats"
    );
  }
};

// Total Orders APi for Super Admin
export const FetchTotalOrders = async (range3: string) => {
  try {
    const res = await axios.get(
      `${API_URL}/dashboard/totalOrdersAcross?range=${range3}`,
      authHeader()
    );

    console.log("testing Data For Orders Chart", res.data);

    return res.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || "Failed to fetch dashboard stats"
    );
  }
};

// top saling items for restaurant
export const topSellingRestaurant = async (range4: string) => {
  try {
    const res = await axios.get(
      `${API_URL}/dashboard/getTopSellingRestaurants?range=${range4}`,
      authHeader()
    );
    console.log("testing restaurant sale data", res.data.data);

    return res.data.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message ||
        "Failed to fetch top Sale Restaurant Data"
    );
  }
};
