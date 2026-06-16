import { createContext, useContext, useState, ReactNode } from "react";
import { getUserProfile } from "../components/Api/profileApi";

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

type ProfileContextType = {
  profile: Profile | null;
  setProfile: (profile: Profile | null) => void;
  refreshProfile: () => Promise<void>;
};

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error("useProfile must be used within a ProfileProvider");
  }
  return context;
};

export const ProfileProvider = ({ children }: { children: ReactNode }) => {
  const [profile, setProfile] = useState<Profile | null>(null);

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

  return (
    <ProfileContext.Provider value={{ profile, setProfile, refreshProfile }}>
      {children}
    </ProfileContext.Provider>
  );
};
