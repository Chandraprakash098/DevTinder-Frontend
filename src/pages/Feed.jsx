import axios from "axios";
import React, { useEffect, useState } from "react";

const Feed = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getFeedPage = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/connection/feed/users`,
        { withCredentials: true }
      );

      setUsers(res.data.users || []);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setError(error.response?.data?.message || "Failed to load feed");
      setLoading(false);
    }
  };

  const sendConnectionRequest = async (toUserId, status="interested") => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/connection/request/send/${status}/${toUserId}`,
        {},
        { withCredentials: true }
      );

      alert(res.data.message || "✅ Connection request sent");
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "❌ Failed to send request");
    }
  };

  useEffect(() => {
    getFeedPage();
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
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Feed Page</h2>
      {users.length === 0 ? (
        <p className="text-center text-gray-500">
          No users found in your feed.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <div key={user._id} className="card bg-base-200 shadow-xl p-4">
              <div className="flex items-center space-x-4">
                <img
                  src={user.photourl || "https://via.placeholder.com/80"}
                  alt={user.firstName}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-lg font-semibold">
                    {user.firstName} {user.lastName}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {user.bio || "No bio available"}
                  </p>
                  <p className="text-sm text-gray-400">
                    {user.age} years old • {user.gender}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => sendConnectionRequest(user._id)}
                >
                  Connect
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Feed;
