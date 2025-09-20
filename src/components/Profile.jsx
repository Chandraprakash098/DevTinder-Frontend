import axios from "axios";
import React, { useState, useEffect } from "react";

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getProfile = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/user/profile/view`,
        { withCredentials: true }
      );

      setProfile(res.data.user); // assuming the API returns { user: { ... } }
      setLoading(false);
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || "Failed to fetch profile");
      setLoading(false);
    }
  };



  useEffect(() => {
    getProfile();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        ⏳ Loading...
      </div>
    );
  }

  if (error) {
    return <div className="text-center text-red-500 mt-10">{error}</div>;
  }

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">My Profile</h2>
      {profile && (
        <div className="card bg-base-200 shadow-xl p-6">
          <div className="flex items-center space-x-4">
            <img
              src={profile.photourl || "https://via.placeholder.com/100"}
              alt={profile.firstName}
              className="w-20 h-20 rounded-full object-cover"
            />
            <div>
              <h3 className="text-lg font-semibold">
                {profile.firstName} {profile.lastName}
              </h3>
              <p className="text-gray-500">
                {profile.bio || "No bio available"}
              </p>
              <p className="text-sm text-gray-400">
                Age: {profile.age} • Gender: {profile.gender}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
