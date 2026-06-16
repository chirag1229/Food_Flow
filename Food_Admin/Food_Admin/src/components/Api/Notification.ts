import axios from "axios";
import { API_URL } from "../Server/Server";
import { authHeader } from "../Utiles/AuthHeader";


// get pending or new restaurant notification
export const getnotification = async () => {
  const res = await axios.get(
    `${API_URL}/restaurunt/getNotification`,
    authHeader()
  );
  return res.data.data;
};

// Mark a notification as read
export const markNotificationRead = async (id: string) => {
  const res = await axios.put(
    `${API_URL}/restaurunt/notifications/${id}/mark-notified`,
    {},
    authHeader()
  );
  return res.data.data;
};
