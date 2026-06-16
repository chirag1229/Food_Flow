// useAuth.tsx
import { createContext, useContext, useState, useEffect } from "react";

type AuthContextType = {
  role: string | null;
  restaurantId: string | null;
  token: string | null;
  imageurl: string | null;
  login: (data: {
    role: string;
    restaurantId: string;
    token: string;
    imageurl: string;
  }) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<string | null>(null);
  const [restaurantId, setRestaurantId] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [imageurl, setImageurl] = useState<string | null>(null);

  useEffect(() => {
    // Initialize state from localStorage
    setRole(localStorage.getItem("role"));
    setRestaurantId(localStorage.getItem("restaurantId"));
    setToken(localStorage.getItem("token"));
    setImageurl(localStorage.getItem("imageurl"));
  }, []);

  const login = ({
    role,
    restaurantId,
    token,
    imageurl,
  }: {
    role: string;
    restaurantId: string;
    token: string;
    imageurl: string;
  }) => {
    localStorage.setItem("role", role);
    localStorage.setItem("restaurantId", restaurantId);
    localStorage.setItem("token", token);
    localStorage.setItem("imageurl", imageurl || "");

    setRole(role);
    setRestaurantId(restaurantId);
    setToken(token);
    setImageurl(imageurl || "");
  };

  const logout = () => {
    const keysToRemove = [
      "role",
      "restaurantId",
      "token",
      "imageurl",
      "restoName",
      "restoEmail",
      "userId",
      "userName",
      "cartId",
    ];

    keysToRemove.forEach((key) => localStorage.removeItem(key));

    setRole(null);
    setRestaurantId(null);
    setToken(null);
    setImageurl(null);
  };

  return (
    <AuthContext.Provider
      value={{ role, restaurantId, token, imageurl, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
