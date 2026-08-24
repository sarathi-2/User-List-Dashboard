import { useEffect, useState } from "react";
import { getUsers } from "../api/userApi";

import UserList from "../components/UserList";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";

const UserDashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getUsers();

      setUsers(data);
    } catch (error) {
      setUsers([]);
      setError("Unable to fetch users. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // TEST ERROR
  const testError = () => {
    setUsers([]);
    setError("Unable to fetch users. Please try again.");
  };

  // TEST EMPTY
  const testEmpty = () => {
    setError("");
    setUsers([]);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 px-5 py-8 sm:px-8 lg:px-12">

      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <h1 className="text-3xl font-bold text-blue-500">
              User Dashboard
            </h1>

            <p className="mt-1 text-bold text-red-500">
              Manage and view users from REST API
            </p>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-2">

            <button
              onClick={fetchUsers}
              disabled={loading}
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Refreshing..." : "↻ Refresh"}
            </button>

            <button
              onClick={testError}
              className="rounded-lg bg-red-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-600"
            >
              Test Error
            </button>

            <button
              onClick={testEmpty}
              className="rounded-lg bg-green-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-500"
            >
              Test Empty
            </button>

          </div>
        </div>

        {/* USER COUNT */}
        {!loading && !error && users.length > 0 && (
          <div className="mb-5">
            <p className="text-sm font-bold text-red-500">
              Total Users:{" "}
              <span className="font-bold text-blue-500">
                {users.length}
              </span>
            </p>
          </div>
        )}

        {/* LOADING */}
        {loading && <Loading />}

        {/* ERROR */}
        {!loading && error && (
          <ErrorMessage message={error} />
        )}

        {/* EMPTY */}
        {!loading && !error && users.length === 0 && (
          <EmptyState />
        )}

        {/* USERS */}
        {!loading && !error && users.length > 0 && (
          <UserList users={users} />
        )}

      </div>
    </div>
  );
};

export default UserDashboard;