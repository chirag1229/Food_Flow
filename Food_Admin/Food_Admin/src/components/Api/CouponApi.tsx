import axios from "axios";
import { API_URL } from "../Server/Server";
import { authHeader } from "../Utiles/AuthHeader";

// Create Api
export const CreateCoupon = async (restaurantId: string, data: any) => {
  const response = await axios.post(`${API_URL}/coupon/${restaurantId}`, data, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
  return response.data;
};

// Get Api
export const getAllCouponCode = async (
  restaurantId: string,
  page = 1,
  limit = 10,
  search = ""
) => {
  const res = await axios.get(
    `${API_URL}/coupon/fetchAll/${restaurantId}?page=${page}&limit=${limit}&search=${search}`,
    authHeader()
  );
  return res.data;
};

// Edit Api
export const updateCoupon = async (
  restaurantId: string,
  couponId: string,
  payload: any
) => {
  const res = await axios.put(
    `${API_URL}/coupon/update/${restaurantId}/${couponId}`,
    payload,
    authHeader()
  );

  return res.data;
};

// Delete APi
export const couponDelete = async (restaurantId: string, couponId: string) => {
  const res = await axios.delete(
    `${API_URL}/coupon/delete/${restaurantId}/${couponId}`,
    authHeader()
  );
  return res.data;
};
