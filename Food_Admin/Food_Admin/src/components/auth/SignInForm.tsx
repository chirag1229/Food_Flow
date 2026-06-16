import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Checkbox from "../form/input/Checkbox";
import { Eye, EyeOff } from "lucide-react";
import { API_URL } from "../Server/Server";
import axios, { AxiosError } from "axios";
import { useAlert } from "../../context/AlertContext";
import { useAuth } from "../../context/AuthProvider";

export default function SignInForm() {
  const navigate = useNavigate();
  const { showAlert } = useAlert();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);

  // login function
  const loginResto = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !Password) {
      showAlert("error", "Email and password are required");
      return;
    }

    try {
      const res = await axios.post(`${API_URL}/restaurunt/loginRestaurunt`, {
        email,
        Password,
      });

      const { token, restaurant } = res.data;

      if (!token || !restaurant) {
        throw new Error("Invalid login response: Missing token or user data");
      }

      showAlert("success", "Login Successful");

      // Update via context
      login({
        token,
        restaurantId: restaurant.id,
        role: restaurant.role || "restaurant",
        imageurl: restaurant.imageurl || "",
      });

      // Store additional data
      localStorage.setItem("restoName", restaurant.name);
      localStorage.setItem("restoEmail", restaurant.email);

      setEmail("");
      setPassword("");

      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (err) {
      const error = err as AxiosError<any>;
      const msg =
        error.response?.data?.message ||
        "Login failed. Please check your credentials.";
      showAlert("error", msg);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-8 shadow-xl">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
            Sign In
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Enter your email and password to sign in
          </p>
        </div>

        <form onSubmit={loginResto} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full mt-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={Password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full mt-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                {showPassword ? (
                  <Eye className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                ) : (
                  <EyeOff className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                )}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
              <Checkbox checked={isChecked} onChange={setIsChecked} />
              Keep me logged in
            </label>
            <Link
              to="/forgot-password"
              className="text-blue-600 hover:underline dark:text-blue-400"
            >
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full px-4 py-2 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition"
          >
            Log In
          </button>
        </form>

        <p className="mt-6 text-sm text-center text-gray-700 dark:text-gray-400">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-blue-600 hover:underline dark:text-blue-400"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
