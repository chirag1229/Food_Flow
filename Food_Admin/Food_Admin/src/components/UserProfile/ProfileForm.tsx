import React, { useEffect, useState } from "react";
import { createUserProfile, updateUserProfile } from "../Api/profileApi";
import { X } from "lucide-react";
import { useAlert } from "../../context/AlertContext";

interface ProfileFormProps {
  restaurantId: string;
  profileId?: string;
  initialData?: any;
  existingData?: any;
  editing?: any;
  isOpen: boolean;
  onClose: () => void;
}

const ProfileForm: React.FC<ProfileFormProps> = ({
  restaurantId,
  profileId,
  initialData,
  existingData,
  editing,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;
  const { showAlert } = useAlert();
  const [formData, setFormData] = useState({
    firstName: initialData?.firstName || "",
    lastName: initialData?.lastName || "",
    email: initialData?.email || "",
    phone: initialData?.phone || "",
    bio: initialData?.bio || "",
    country: initialData?.country || "",
    city: initialData?.city || "",
    postalCode: initialData?.postalCode || "",
    imageurl: initialData?.imageurl || "",
  });

  useEffect(() => {
    if (editing && existingData) {
      setFormData(existingData);
    }
  }, [editing, existingData]);

  // Create/update Finction
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append("firstName", formData.firstName);
      data.append("lastName", formData.lastName);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      data.append("bio", formData.bio);
      data.append("country", formData.country);
      data.append("city", formData.city);
      data.append("postalCode", formData.postalCode);
      if (formData.imageurl && formData.imageurl instanceof File) {
        data.append("imageurl", formData.imageurl);
      }

      // Edit / Create APi
      if (profileId) {
        await updateUserProfile(profileId, data);
        showAlert("success", "Updated successfully");
      } else {
        await createUserProfile(restaurantId, data);
        showAlert("success", "Created successfully");
      }

      onClose();
    } catch (err: any) {
      const backendMessage =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message;
      showAlert("error", backendMessage || "Something went wrong");
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-md space-y-5 dark:bg-white/[0.03] text-white  w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-300 hover:text-red-500 rounded-lg  hover:bg-gray-25/3 text-xl font-bold"
        >
          <X className="w-5 h-5 " />
        </button>

        <h2 className="text-2xl font-semibold mb-6">
          {editing ? "Edit Profile" : "Create Profile"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1">First Name</label>
              <input
                name="firstName"
                value={formData.firstName}
                onChange={(e) =>
                  setFormData({ ...formData, firstName: e.target.value })
                }
                placeholder="Enter First Name"
                className="w-full px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700"
              />
            </div>
            <div>
              <label className="block mb-1">Last Name</label>
              <input
                name="lastName"
                value={formData.lastName}
                onChange={(e) =>
                  setFormData({ ...formData, lastName: e.target.value })
                }
                placeholder="Enter Last Name"
                className="w-full px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700"
              />
            </div>
            <div>
              <label className="block mb-1">Email</label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="Enter Email"
                className="w-full px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700"
              />
            </div>
            <div>
              <label className="block mb-1">Phone Number</label>
              <input
                name="phone"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="Enter Phone Number"
                className="w-full px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block mb-1">Bio</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={(e) =>
                  setFormData({ ...formData, bio: e.target.value })
                }
                placeholder="Enter Bio"
                className="w-full px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1">Country</label>
              <input
                name="country"
                value={formData.country}
                onChange={(e) =>
                  setFormData({ ...formData, country: e.target.value })
                }
                placeholder="Enter Country"
                className="w-full px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700"
              />
            </div>
            <div>
              <label className="block mb-1">City/State</label>
              <input
                name="city"
                value={formData.city}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
                placeholder="Enter City/State"
                className="w-full px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700"
              />
            </div>
            <div>
              <label className="block mb-1">Postal Code</label>
              <input
                name="postalCode"
                value={formData.postalCode}
                onChange={(e) =>
                  setFormData({ ...formData, postalCode: e.target.value })
                }
                placeholder="Enter Postal Code"
                className="w-full px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700"
              />
            </div>
            <div>
              <label className="block mb-1">Restaurant Logo</label>
              <input
                type="file"
                accept="image/*"
                name="imageurl"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    imageurl: e.target.files ? e.target.files[0] : null,
                  })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700"
              />
              {formData.imageurl && (
                <img
                  src={
                    formData.imageurl instanceof File
                      ? URL.createObjectURL(formData.imageurl)
                      : `https://restaurantmanagement-new.onrender.com${formData.imageurl}`
                  }
                  alt="Preview"
                  className="w-20 h-20 mt-3 rounded-full object-cover border border-gray-600"
                />
              )}
            </div>
          </div>

          <div className="text-right">
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold"
            >
              {editing ? "Update Profile" : "Create Profile"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileForm;
