import axios from "axios";
import { API_URL } from "../Server/Server";

// Crete Profile
export const createUserProfile = async (
  restaurantId: string,
  data: FormData
) => {
  return axios.post(
    `${API_URL}/restauruntProfile/restaurant/${restaurantId}/user-profile`,
    data,
    {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
};

// Edit Profile
export const updateUserProfile = async (profileId: string, data: FormData) => {
  return axios.put(
    `${API_URL}/restauruntProfile/restaurant/user-profile/${profileId}`,
    data,
    {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
};

// GET user profile by restaurantId
export const getUserProfile = async (restaurantId: string) => {
  return axios.get(
    `${API_URL}/restauruntProfile/restaurant/user-profile/${restaurantId}`,
    {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
};
