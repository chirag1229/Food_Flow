import axios from "axios";
import { API_URL } from "../Server/Server";
import { authHeader } from "../Utiles/AuthHeader";

export interface Category {
  _id: string;
  name: string;
  description: string;
  menuId: string;
}

export const getAllCategories = async (
  restaurantId: string,
  page: number = 1,
  limit: number = 10,
  searchTerm: string = ""
) => {
  const response = await axios.get(
    `${API_URL}/menu/restaurants/${restaurantId}/categories?page=${page}&limit=${limit}&search=${searchTerm}`,
    authHeader()
  );
  return response.data;
};

export const getCategoryName = async (restaurantId: string) => {
  const response = await axios.get(
    `${API_URL}/menu/restaurant/${restaurantId}/categories/names`,
    authHeader()
  );
  return response.data.data;
};

// Ceate APi
export const createCategory = async (menuId: string, data: FormData) => {
  const res = await axios.post(`${API_URL}/menu/${menuId}/categories`, data, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

// Update Api
export const updateCategory = async (menuId: string, id: string, data: any) => {
  const res = await axios.put(
    `${API_URL}/menu/${menuId}/categories/${id}`,
    data,
    authHeader()
  );
  return res.data;
};

// Delete Api
export const deleteCategory = async (menuId: string, id: string) => {
  const res = await axios.delete(
    `${API_URL}/menu/${menuId}/categories/${id}`,
    authHeader()
  );

  return res.data;
};
