import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";

const Sidebar = () => {
      const navigate = useNavigate();

  const { logout } =
    useAuthStore();

  const handleLogout = () => {

    logout();

    navigate("/");
  };
  return (
    <div className="w-64 min-h-screen bg-slate-900 text-white p-5">
      <h1 className="text-2xl font-bold mb-8">
        Event Dashboard
      </h1>

      <div className="flex flex-col gap-4">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/categories">Category</Link>
        <Link to="/speakers">Speaker</Link>
        <Link to="/events">Event</Link>
        <Link to="/biodata">Biodata</Link>
      </div>
      <button
        onClick={handleLogout}

        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg mt-10"
      >
        Logout
      </button>
    </div>
  );
};

export default Sidebar;