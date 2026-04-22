import { useEffect, useState } from "react";
import { getToken } from "../utils/auth";

export default function UsersSection() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("http://localhost:5000/users", {
          headers: {
            Authorization: `Bearer ${getToken()}`
          }
        });

        if (!res.ok) {
          const text = await res.text();
          console.error("API error:", text);
          setUsers([]);
          return;
        }

        const data = await res.json();

        if (Array.isArray(data)) {
          setUsers(data);
        } else {
          setUsers([]);
          console.error("API error:", data);
        }
      } catch (err) {
        console.error(err);
        setUsers([]);
      }
    };

    fetchUsers();
  }, []);

  const changeRole = async (id, role) => {
    await fetch(`http://localhost:5000/users/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify({ role })
    });

    setUsers(prev =>
      prev.map(u =>
        u._id === id ? { ...u, role } : u
      )
    );
  };

  return (
    <div className="flex flex-col items-center text-white">

      <div className="w-full max-w-2xl mb-4">
        <h2 className="text-xl font-semibold">👥 Users</h2>
      </div>

      <div className="w-full max-w-2xl flex flex-col gap-3">

        {users.map((u) => (
          <div
            key={u._id}
            className="flex justify-between items-center bg-[#2b2d31] border border-[#1e1f22] rounded-xl p-3"
          >

            <div>
              <p className="font-medium">{u.name}</p>
              <p className="text-xs text-gray-400">{u.email}</p>
            </div>

            <div className="flex items-center gap-2">

              <select
                value={u.role}
                onChange={(e) => changeRole(u._id, e.target.value)}
                className="bg-[#1e1f22] text-xs px-2 py-1 rounded"
              >
                <option value="user">user</option>
                <option value="moderator">moderator</option>
                <option value="admin">admin</option>
              </select>

              <button className="text-xs px-2 py-1 bg-red-500 rounded hover:bg-red-600">
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}