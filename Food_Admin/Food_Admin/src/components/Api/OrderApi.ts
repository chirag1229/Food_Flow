import axios from "axios";
import { API_URL } from "../Server/Server";
import { authHeader } from "../Utiles/AuthHeader";


export const fetchAllOrder = async (
  restaurantId: string,
  search: string = "",
  page: number = 1,
  limit: number = 10,
  orderStatus: string = "",
  paymentStatus: string = "",
  startDate = "",
  endDate = ""
) => {
  const res = await axios.get(
    `${API_URL}/order/restaurantOrders/${restaurantId}?page=${page}&limit=${limit}&search=${search}&orderStatus=${orderStatus}&paymentStatus=${paymentStatus}&startDate=${startDate}&endDate=${endDate}`,
    authHeader()
  );

  return res.data || [];
};
