import { useEffect, useState } from "react";
import { api } from "../services/api";

//## user: id, username, email, password
type User = {
  id: number;
  username: string;
  email: string;
};

const Users = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);

    const fetchUsers = async () => {
      try {
        // apI:..
        const res = await api.get("/users");
        setUsers(res.data);
        setError("");
      } catch (err) {
        console.error("Fehler beim Fetchen von Users", err);
        setError("Wir konnten nicht die Users finden");
      } finally {
        setLoading(false);
      }
    };
    // ######
    fetchUsers();
  }, []);

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4">
      {/* Die Card-Box */}
      <div className="flex flex-col">
        <h3 className="text-2xl font-bold text-center mb-6 text-gray-800">
          {" "}
          Users{" "}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 w-full w-max-4xl gap-4">
          {users.map((u) => (
            <div key={u.id} className="bg-amber-100 p-4 ">
              <span className="text-slate-400">#{u.id}</span>
              <p className="">{u.username}</p>
              <div>
                <span className="text-slate-400">Email:</span>
                <p>{u.email}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Users;
