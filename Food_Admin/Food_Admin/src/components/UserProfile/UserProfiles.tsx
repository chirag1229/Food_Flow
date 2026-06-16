import { useEffect, useState } from "react";
import PageBreadcrumb from "../common/PageBreadCrumb";
import ProfileForm from "./ProfileForm";
import { getUserProfile } from "../Api/profileApi";

export default function UserProfiles() {
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(false);

  const restaurantId = localStorage.getItem("restaurantId");
  type Profile = {
    _id?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    bio?: string;
    country?: string;
    city?: string;
    postalCode?: string;
    imageurl?: string;
  };

  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    const refreshProfile = async () => {
      try {
        const restaurantId = localStorage.getItem("restaurantId");
        if (!profile) {
          if (!restaurantId) {
            setProfile(null);
            return;
          }
          const res = await getUserProfile(restaurantId);
          setProfile(res.data.data);
        }
      } catch (err) {
        console.log("No profile exists yet");
        setProfile(null);
      }
    };
    refreshProfile();
  }, []);

  return (
    <>
      <PageBreadcrumb pageTitle="My Profile" />
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
        <div className="flex justify-between ">
          <h3 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-7">
            My Profile
          </h3>

          {profile ? (
            <button
              onClick={() => {
                setEditing(true);
                setShowModal(true);
              }}
              className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 transition mb-2"
            >
              Edit Profile
            </button>
          ) : (
            <button
              onClick={() => {
                setEditing(false);
                setShowModal(true);
              }}
              className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 transition mb-2"
            >
              Create Profile
            </button>
          )}
        </div>

        <div className="space-y-6">
          <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex flex-col items-center w-full gap-6 xl:flex-row">
                <div className="w-20 h-20 overflow-hidden border border-gray-200 rounded-full dark:border-gray-800 ">
                  <img
                    src={`https://restaurantmanagement-new.onrender.com${profile?.imageurl}`}
                    alt="user"
                    className="object-cover rounded-md"
                  />
                </div>
                <div className="order-3 xl:order-2">
                  <h4 className="mb-2 text-lg font-semibold text-center text-gray-800 dark:text-white/90 xl:text-left capitalize">
                    {profile?.firstName} {profile?.lastName}
                  </h4>
                  <div className="flex flex-col items-center gap-1 text-center xl:flex-row xl:gap-3 xl:text-left">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Admin
                    </p>
                    <div className="hidden h-3.5 w-px bg-gray-300 dark:bg-gray-700 xl:block"></div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {profile?.city || "-"} {profile?.country || "-"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
                  Personal Information
                </h4>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-7 2xl:gap-x-32">
                  <div>
                    <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                      First Name
                    </p>
                    <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                      {profile?.firstName || "-"}
                    </p>
                  </div>
                  <div>
                    <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                      Last Name
                    </p>
                    <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                      {profile?.lastName || "-"}
                    </p>
                  </div>
                  <div>
                    <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                      Email address
                    </p>
                    <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                      {profile?.email || "-"}
                    </p>
                  </div>
                  <div>
                    <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                      {profile?.phone || "-"}
                    </p>
                  </div>
                  <div>
                    <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                      Bio
                    </p>
                    <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                      {profile?.bio || "-"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
                  Address
                </h4>
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-7 2xl:gap-x-32">
                  <div>
                    <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                      Country
                    </p>
                    <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                      {profile?.country || "-"}
                    </p>
                  </div>

                  <div>
                    <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                      City/State
                    </p>
                    <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                      {profile?.city || "-"}
                    </p>
                  </div>

                  <div>
                    <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                      Postal Code
                    </p>
                    <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                      {profile?.postalCode || "-"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Form Model  */}
      <ProfileForm
        restaurantId={restaurantId!}
        profileId={profile?._id}
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        editing={editing}
        existingData={profile}
      />
    </>
  );
}
