import { useState } from "react";
import { Link, useNavigate } from "react-router";
import Checkbox from "../form/input/Checkbox";
import { Eye, EyeOff } from "lucide-react";
import axios from "axios";
import { API_URL } from "../Server/Server";
import { useAlert } from "../../context/AlertContext";

export default function SignUpForm() {
  const navigate = useNavigate();
  const { showAlert } = useAlert();
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [formdata, setFormdata] = useState({
    name: "",
    ownerName: "",
    email: "",
    Password: "",
    phone: "",
    address: "",
    cuisines: "",
  });

  // singup page
  const singupResto = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${API_URL}/restaurunt/createRestaurunt`,
        formdata
      );

      if (res.data.success === true) {
        showAlert("success", "Restaurant Created Successfully!");
      }

      setTimeout(() => {
        navigate("/signin");
      }, 1000);
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong. Please try again.";
      showAlert("error", message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center px-4">
      <div className="w-[500px] max-w-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-8 shadow-xl mt-10">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
            Sign Up
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Enter your email and password to sign up!
          </p>
        </div>

        <form onSubmit={singupResto}>
          <div className="space-y-5">
            {/* Name Fields */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Restaurant Name
                </label>
                <input
                  type="text"
                  value={formdata.name}
                  onChange={(e) =>
                    setFormdata({ ...formdata, name: e.target.value })
                  }
                  placeholder="Enter Restaurant Name"
                  className="w-full mt-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md dark:bg-gray-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Owner Name
                </label>
                <input
                  type="text"
                  value={formdata.ownerName}
                  onChange={(e) =>
                    setFormdata({ ...formdata, ownerName: e.target.value })
                  }
                  placeholder="Enter Owner Name"
                  className="w-full mt-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md dark:bg-gray-800 dark:text-white"
                />
              </div>
            </div>
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Email
              </label>
              <input
                type="email"
                value={formdata.email}
                onChange={(e) =>
                  setFormdata({ ...formdata, email: e.target.value })
                }
                placeholder="Enter your email"
                className="w-full mt-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md dark:bg-gray-800 dark:text-white"
              />
            </div>
            {/* Password and Phone */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formdata.Password}
                    onChange={(e) =>
                      setFormdata({ ...formdata, Password: e.target.value })
                    }
                    placeholder="Enter your password"
                    className="w-full mt-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md dark:bg-gray-800 dark:text-white"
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

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Phone
                </label>
                <input
                  type="tel"
                  value={formdata.phone}
                  onChange={(e) =>
                    setFormdata({ ...formdata, phone: e.target.value })
                  }
                  placeholder="Enter your phone"
                  className="w-full mt-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md dark:bg-gray-800 dark:text-white"
                />
              </div>
            </div>
            {/* Address */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Address
              </label>
              <textarea
                rows={2}
                value={formdata.address}
                onChange={(e) =>
                  setFormdata({ ...formdata, address: e.target.value })
                }
                placeholder="Enter your address..."
                className="w-full mt-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md dark:bg-gray-800 dark:text-white"
              ></textarea>
            </div>
            {/* Cuisines */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Cuisines
              </label>
              <input
                type="text"
                value={formdata.cuisines}
                onChange={(e) =>
                  setFormdata({ ...formdata, cuisines: e.target.value })
                }
                placeholder="e.g. Italian, Indian, Fast Food"
                className="w-full mt-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md dark:bg-gray-800 dark:text-white"
              />
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start gap-3">
              <Checkbox
                className="w-5 h-5 mt-1"
                checked={isChecked}
                onChange={setIsChecked}
              />
              <p className="text-sm text-gray-600 dark:text-gray-400">
                By creating an account, you agree to our{" "}
                <span className="text-blue-600 dark:text-blue-400">Terms</span>{" "}
                and{" "}
                <span className="text-blue-600 dark:text-blue-400">
                  Privacy Policy
                </span>
                .
              </p>
            </div>
            {/* Submit Button */}
            <div>
              <button
                type="submit"
                className="w-full px-4 py-3 text-white bg-blue-600 hover:bg-blue-700 transition font-semibold rounded-lg shadow"
              >
                Sign Up
              </button>
            </div>
          </div>
        </form>

        {/* Sign In Link */}
        <p className="mt-6 text-sm text-center text-gray-700 dark:text-gray-400">
          Already have an account?{" "}
          <Link
            to="/signin"
            className="text-blue-600 hover:underline dark:text-blue-400"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
