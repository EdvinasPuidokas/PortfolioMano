import { Link, Outlet, useNavigate } from "react-router-dom";

export default function AdminLayout() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="h-screen bg-[#1e1f22] text-white flex overflow-hidden">

      {/* SIDEBAR */}
      <div className="w-60 bg-[#111214] border-r border-[#2b2d31] p-4 flex flex-col h-screen sticky top-0">

        <h2 className="text-xl font-bold mb-4">⚙️ ADMIN</h2>

        <Link className="hover:bg-[#2b2d31] p-2 rounded" to="/admin/projects">
          📁 Projects
        </Link>

        <Link className="hover:bg-[#2b2d31] p-2 rounded" to="/admin/users">
          👥 Users
        </Link>

        <Link className="hover:bg-[#2b2d31] p-2 rounded" to="/admin/about">
          ℹ️ About
        </Link>

        <div className="mt-auto pt-4 border-t border-[#2b2d31]">
          <button
            onClick={logout}
            className="
              w-full py-2 rounded
              bg-red-600 hover:bg-red-500
              transition
              font-medium
            "
          >
            Logout
          </button>
        </div>
      </div>

      {/* MAIN */}
      <div className="flex-1 flex flex-col min-w-0 h-screen">

        {/* TOP BAR */}
        <div className="h-14 min-h-14 bg-[#2b2d31] border-b border-[#1e1f22] flex items-center px-4">
          <span className="text-sm opacity-70">Admin Panel</span>
        </div>

        {/* CONTENT */}
        <div className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </div>

      </div>
    </div>
  );
}