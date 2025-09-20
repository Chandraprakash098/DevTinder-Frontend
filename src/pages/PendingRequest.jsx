import axios from "axios";
import React, { useEffect, useState } from "react";

const PendingRequest = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getPendingConnectionRequest = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/connection/requests/received`,
        { withCredentials: true }
      );

      setRequests(res.data.connectionRequest || []);
      setLoading(false);
    } catch (error) {
      console.error(err);
      setError(err.response?.data?.message || "❌ Failed to fetch requests");
      setLoading(false);
    }
  };

  const AcceptOrRejectTheRequest = async (requestId, status) => {
    try {
      const res = await axios.post(
        `http://localhost:3001/api/connection/request/review/${status}/${requestId}`,
        {},
        { withCredentials: true }
      );
      alert(res.data.message || `✅ Request ${status}`);
      // Refresh requests after action
      getPendingConnectionRequest;
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "❌ Failed ");
    }
  };

  useEffect(() => {
    getPendingConnectionRequest();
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
      <h2 className="text-2xl font-bold mb-6 text-center">Pending Requests</h2>

      {requests.length === 0 ? (
        <p className="text-center text-gray-500">No pending requests</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {requests.map((req) => (
            <div key={req._id} className="card bg-base-200 shadow-xl p-4">
              <div className="flex items-center space-x-4">
                <img
                  src="https://via.placeholder.com/80" // since backend doesn’t return photo
                  alt={req.fromUserId.firstName}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-lg font-semibold">
                    {req.fromUserId.firstName} {req.fromUserId.lastName}
                  </h3>
                  <p className="text-sm text-gray-400">Status: {req.status}</p>
                </div>
              </div>
              <div className="mt-4 flex justify-end space-x-2">
                <button
                  className="btn btn-success btn-sm"
                  onClick={()=> AcceptOrRejectTheRequest(req._id, "accepted")}
                >
                  Accept
                </button>
                <button
                  className="btn btn-error btn-sm"
                  onClick={()=> AcceptOrRejectTheRequest(req._id, "rejected")}
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PendingRequest;
