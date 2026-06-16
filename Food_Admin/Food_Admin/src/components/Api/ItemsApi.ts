import axios from "axios";

import { API_URL } from "../Server/Server";
import { authHeader } from "../Utiles/AuthHeader";

// Get Api
export const getAllItems = async (
  restaurantId: string,
  page: number = 1,
  limit: number = 10,
  searchTerm: string = ""
) => {
  const res = await axios.get(
    `${API_URL}/menu/restaurants/${restaurantId}/items?page=${page}&limit=${limit}&search=${searchTerm}`,
    authHeader()
  );

  return res.data || [];
};

// update api
export const updateItem = async (
  menuId: string,
  categoryId: string,
  itemId: string,
  data: any
) => {
  const res = await axios.put(
    `${API_URL}/menu/${menuId}/categories/${categoryId}/items/${itemId}`,
    data,
    authHeader()
  );
  return res.data;
};

// Delete Api
export const deleteItem = async (categoryId: string, itemId: string) => {
  const res = await axios.delete(
    `${API_URL}/menu/categories/${categoryId}/items/${itemId}`,
    authHeader()
  );
  return res.data;
};
