import axios from "axios";
import { API_URL } from "../Server/Server";
import { authHeader } from "../Utiles/AuthHeader";


// Fetch Menus by Restaurant
export const fetchMenusByRestaurant = async (
  restaurantId: string,
  page: number = 1,
  limit: number = 10,
  searchTerm: string = ""
) => {
  const response = await axios.get(
    `${API_URL}/menu/restaurant/${restaurantId}/menus?page=${page}&limit=${limit}&search=${searchTerm}`,
    authHeader()
  );
  return response.data;
};

export const fetchMenuName = async (restaurantId: string) => {
  const response = await axios.get(
    `${API_URL}/menu/restaurant/${restaurantId}/names`,
    authHeader()
  );
  return response.data.data;
};

// Create Menu
export const createMenu = async (restaurantId: string, title: string) => {
  const response = await axios.post(
    `${API_URL}/menu/${restaurantId}/createMenu`,
    { title },
    authHeader()
  );
  return response.data;
};

// Update Menu
export const updateMenu = async (menuId: string, title: string) => {
  const response = await axios.put(
    `${API_URL}/menu/${menuId}`,
    { title },
    {
      ...authHeader(),
      headers: {
        ...authHeader().headers,
        "Content-Type": "application/json",
      },
    }
  );
  return response.data;
};

// Delete Menu
export const deleteMenu = async (menuId: string) => {
  const response = await axios.delete(`${API_URL}/menu/${menuId}`, authHeader());
  return response.data;
};
