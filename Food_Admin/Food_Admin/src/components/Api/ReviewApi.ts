import axios from "axios";
import { API_URL } from "../Server/Server";

export const getReview = async (
  search: string = "",
  page: number = 1,
  limit: number = 10
) => {
  const restaurantId = localStorage.getItem("restaurantId");
  const res = await axios.get(
    `${API_URL}/review/restorunt/${restaurantId}?page=${page}&limit=${limit}&search=${search}`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
  return res.data;
};

export const deleteReview = async (userId: string) => {
  const restaurantId = localStorage.getItem("restaurantId");
  const res = await axios.delete(
    `${API_URL}/review/${userId}/restorunt/${restaurantId}`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );

  return res.data;
};
