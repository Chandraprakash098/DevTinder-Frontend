import axios from "axios";
import React, { useState, useEffect } from "react";

const Friends = () => {
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getAllConnections = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/connection/my/connections`,
        { withCredentials: true }
      );

      setFriends(res.data.friends || []); // ✅ use the correct key
      setLoading(false);
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || "❌ Failed to fetch connections");
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllConnections();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-screen">⏳ Loading...</div>;
  }

  if (error) {
    return <div className="text-center text-red-500 mt-10">{error}</div>;
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">My Friends</h2>
      {friends.length === 0 ? (
        <p className="text-center text-gray-500">No friends found</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {friends.map((friend) => (
            <div key={friend._id} className="card bg-base-200 shadow-xl p-4">
              <div className="flex items-center space-x-4">
                <img
                  src={friend.photourl || "https://via.placeholder.com/80"}
                  alt={friend.firstName}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-lg font-semibold">
                    {friend.firstName} {friend.lastName}
                  </h3>
                  <p className="text-sm text-gray-400">{friend.bio || "No bio available"}</p>
                  <p className="text-sm text-gray-400">{friend.age} years old • {friend.gender}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Friends;
