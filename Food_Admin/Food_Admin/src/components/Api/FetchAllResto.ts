import axios from "axios";
import { API_URL } from "../Server/Server";
import { authHeader } from "../Utiles/AuthHeader";


interface GetRestoParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}

// fetch all Restaurant
export const getAllResto = async ({
  page = 1,
  limit = 10,
  search = "",
  status = "",
}: GetRestoParams) => {
  const res = await axios.get(`${API_URL}/restaurunt/getAllRestauruntByAdmin`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    params: { page, limit, search, status },
  });
  return res.data || [];
};

// status Approve Api
export const approveRestaurant = async (restaurantId: string) => {
  const res = await axios.patch(
    `${API_URL}/restaurunt/approve/${restaurantId}`,
    {},
    authHeader()
  );
  return res.data;
};

// Status Reject Api
export const rejectRestaurant = async (restaurantId: string) => {
  const res = await axios.patch(
    `${API_URL}/restaurunt/reject/${restaurantId}`,
    {},
    authHeader()
  );
  return res.data;
};
