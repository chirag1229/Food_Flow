import axios from "axios";
import { API_URL } from "../Server/Server";

interface Getuser {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}

export const FetchAllUserByAdmin = async ({
  page = 1,
  limit = 10,
  search = "",
}: Getuser) => {
  const res = await axios.get(`${API_URL}/user/getAllUser`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    params: { page, limit, search },
  });

  console.log("testing data:", res.data);

  return res.data.data || [];
};
